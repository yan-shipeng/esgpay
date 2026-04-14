import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";

export interface Student {
  id: string;
  name: string;
  connectedAt: number;
  voted: boolean;
  vote?: string;
}

export interface SessionState {
  currentSlide: number;
  students: Map<string, Student>;
  votes: Map<string, string>; // socketId -> optionId
  votingOpen: boolean;
  resultsRevealed: boolean;
}

// In-memory session state (single session for classroom use)
const session: SessionState = {
  currentSlide: 1,
  students: new Map(),
  votes: new Map(),
  votingOpen: false,
  resultsRevealed: false,
};

// Track socket-to-student mapping for reconnection
const socketToStudent = new Map<string, string>(); // socketId -> name

export function getSession(): SessionState {
  return session;
}

export function getVoteTally(): Record<string, number> {
  const tally: Record<string, number> = { A: 0, B: 0, C: 0 };
  for (const vote of Array.from(session.votes.values())) {
    tally[vote] = (tally[vote] || 0) + 1;
  }
  return tally;
}

export function getStudentList(): Array<{ name: string; voted: boolean }> {
  return Array.from(session.students.values()).map((s) => ({
    name: s.name,
    voted: s.voted,
  }));
}

export function initSocketServer(httpServer: HttpServer): Server {
  const io = new Server(httpServer, {
    cors: { origin: "*", methods: ["GET", "POST"] },
    path: "/api/socket.io",
  });

  io.on("connection", (socket: Socket) => {
    console.log(`[Socket] Client connected: ${socket.id}`);

    // ── Student joins ──
    socket.on("student:join", (data: { name: string }, callback?: (res: any) => void) => {
      const name = (data.name || "").trim();
      if (!name) {
        callback?.({ success: false, error: "Name is required" });
        return;
      }

      // Check if student with same name already exists (reconnection)
      let existingStudent: Student | undefined;
      for (const [, student] of Array.from(session.students.entries())) {
        if (student.name === name) {
          existingStudent = student;
          break;
        }
      }

      if (existingStudent) {
        // Reconnection: update socket id
        session.students.delete(existingStudent.id);
        existingStudent.id = socket.id;
        session.students.set(socket.id, existingStudent);
        
        // Transfer vote mapping
        for (const [oldId, vote] of Array.from(session.votes.entries())) {
          if (oldId === existingStudent.id || Array.from(session.students.values()).find(s => s.name === name && s.vote === vote)) {
            session.votes.delete(oldId);
            session.votes.set(socket.id, vote);
            break;
          }
        }
      } else {
        const student: Student = {
          id: socket.id,
          name,
          connectedAt: Date.now(),
          voted: false,
        };
        session.students.set(socket.id, student);
      }

      socketToStudent.set(socket.id, name);
      socket.join("students");

      // Send current state to the joining student
      callback?.({
        success: true,
        currentSlide: session.currentSlide,
        votingOpen: session.votingOpen,
        hasVoted: existingStudent?.voted || false,
      });

      // Notify teacher of updated student list
      io.to("teacher").emit("session:students", getStudentList());
      io.to("teacher").emit("session:studentCount", session.students.size);
    });

    // ── Teacher joins ──
    socket.on("teacher:join", (callback?: (res: any) => void) => {
      socket.join("teacher");
      callback?.({
        success: true,
        currentSlide: session.currentSlide,
        students: getStudentList(),
        studentCount: session.students.size,
        voteTally: getVoteTally(),
        votingOpen: session.votingOpen,
        resultsRevealed: session.resultsRevealed,
        totalVotes: session.votes.size,
      });
    });

    // ── Teacher navigates slides ──
    socket.on("teacher:setSlide", (data: { slideId: number }) => {
      session.currentSlide = data.slideId;
      
      // Auto-open voting on slide 5 (options slide)
      if (data.slideId === 5) {
        session.votingOpen = true;
      }
      
      // Broadcast to all students
      io.to("students").emit("session:slideChanged", {
        slideId: data.slideId,
        votingOpen: session.votingOpen,
      });
      
      // Also confirm to teacher
      io.to("teacher").emit("session:slideChanged", {
        slideId: data.slideId,
        votingOpen: session.votingOpen,
      });
    });

    // ── Teacher toggles voting ──
    socket.on("teacher:toggleVoting", (data: { open: boolean }) => {
      session.votingOpen = data.open;
      io.to("students").emit("session:votingStatus", { open: data.open });
      io.to("teacher").emit("session:votingStatus", { open: data.open });
    });

    // ── Teacher reveals results ──
    socket.on("teacher:revealResults", () => {
      session.resultsRevealed = true;
      io.to("teacher").emit("session:voteTally", getVoteTally());
    });

    // ── Teacher hides results ──
    socket.on("teacher:hideResults", () => {
      session.resultsRevealed = false;
      io.to("teacher").emit("session:resultsHidden", {});
    });

    // ── Teacher resets session ──
    socket.on("teacher:resetSession", () => {
      session.currentSlide = 1;
      session.votes.clear();
      session.votingOpen = false;
      session.resultsRevealed = false;
      for (const student of Array.from(session.students.values())) {
        student.voted = false;
        student.vote = undefined;
      }
      io.to("students").emit("session:reset", {});
      io.to("teacher").emit("session:reset", {});
    });

    // ── Student votes ──
    socket.on("student:vote", (data: { optionId: string }, callback?: (res: any) => void) => {
      if (!session.votingOpen) {
        callback?.({ success: false, error: "Voting is not open" });
        return;
      }

      const student = session.students.get(socket.id);
      if (!student) {
        callback?.({ success: false, error: "Not joined" });
        return;
      }

      if (student.voted) {
        callback?.({ success: false, error: "Already voted" });
        return;
      }

      const validOptions = ["A", "B", "C"];
      if (!validOptions.includes(data.optionId)) {
        callback?.({ success: false, error: "Invalid option" });
        return;
      }

      student.voted = true;
      student.vote = data.optionId;
      session.votes.set(socket.id, data.optionId);

      callback?.({ success: true });

      // Notify teacher of updated counts
      io.to("teacher").emit("session:students", getStudentList());
      io.to("teacher").emit("session:voteCount", session.votes.size);
      
      // If results already revealed, send updated tally
      if (session.resultsRevealed) {
        io.to("teacher").emit("session:voteTally", getVoteTally());
      }
    });

    // ── Disconnect ──
    socket.on("disconnect", () => {
      console.log(`[Socket] Client disconnected: ${socket.id}`);
      // Don't remove student on disconnect — allow reconnection
      // Just log it
    });
  });

  return io;
}
