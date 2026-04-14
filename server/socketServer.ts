import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";

export interface Student {
  id: string;
  name: string;
  connectedAt: number;
  // Per-DP vote tracking: dpVotes[dp] = optionId voted
  dpVotes: Record<number, string>;
}

export interface SessionState {
  currentSlide: number;
  currentStep: number;       // Which reveal step is shown (0-indexed)
  currentDP: number;         // Active decision point (0 = intro, 1-4)
  students: Map<string, Student>;
  // Per-DP votes: dpVotes[dp][socketId] = optionId
  dpVotes: Record<number, Map<string, string>>;
  votingOpen: boolean;
  activeVotingDP: number;    // Which DP is currently accepting votes
  resultsRevealed: boolean;
}

const session: SessionState = {
  currentSlide: 1,
  currentStep: 0,
  currentDP: 0,
  students: new Map(),
  dpVotes: { 1: new Map(), 2: new Map(), 3: new Map(), 4: new Map() },
  votingOpen: false,
  activeVotingDP: 0,
  resultsRevealed: false,
};

// Track socket-to-name for reconnection
const socketToName = new Map<string, string>();

export function getSession(): SessionState {
  return session;
}

export function getVoteTally(dp: number): Record<string, number> {
  const tally: Record<string, number> = { A: 0, B: 0, C: 0 };
  const votes = session.dpVotes[dp];
  if (!votes) return tally;
  for (const vote of Array.from(votes.values())) {
    tally[vote] = (tally[vote] || 0) + 1;
  }
  return tally;
}

export function getStudentList(): Array<{ name: string; voted: boolean }> {
  const dp = session.activeVotingDP;
  return Array.from(session.students.values()).map((s) => ({
    name: s.name,
    voted: dp > 0 ? dp in s.dpVotes && s.dpVotes[dp] !== undefined : false,
  }));
}

export function getVoteCount(dp: number): number {
  return session.dpVotes[dp]?.size ?? 0;
}

export function initSocketServer(httpServer: HttpServer): Server {
  const io = new Server(httpServer, {
    cors: { origin: "*", methods: ["GET", "POST"] },
    path: "/api/socket.io",
  });

  io.on("connection", (socket: Socket) => {
    console.log(`[Socket] Client connected: ${socket.id}`);

    // ── Student joins ──
    socket.on("student:join", (data: { name: string }, callback?: (res: unknown) => void) => {
      const name = (data.name || "").trim();
      if (!name) {
        callback?.({ success: false, error: "Name is required" });
        return;
      }

      // Check for reconnection by name
      let existingStudent: Student | undefined;
      for (const [, student] of Array.from(session.students.entries())) {
        if (student.name === name) {
          existingStudent = student;
          break;
        }
      }

      if (existingStudent) {
        // Reconnect: reassign socket id
        session.students.delete(existingStudent.id);
        // Transfer DP vote mappings
        for (const dp of [1, 2, 3, 4]) {
          const oldVote = session.dpVotes[dp]?.get(existingStudent.id);
          if (oldVote !== undefined) {
            session.dpVotes[dp].delete(existingStudent.id);
            session.dpVotes[dp].set(socket.id, oldVote);
          }
        }
        existingStudent.id = socket.id;
        session.students.set(socket.id, existingStudent);
      } else {
        const student: Student = {
          id: socket.id,
          name,
          connectedAt: Date.now(),
          dpVotes: {},
        };
        session.students.set(socket.id, student);
      }

      socketToName.set(socket.id, name);
      socket.join("students");

      const dp = session.activeVotingDP;
      const hasVoted = dp > 0 && existingStudent?.dpVotes?.[dp] !== undefined;

      callback?.({
        success: true,
        currentSlide: session.currentSlide,
        currentStep: session.currentStep,
        votingOpen: session.votingOpen,
        activeVotingDP: session.activeVotingDP,
        hasVoted,
        myVote: dp > 0 ? existingStudent?.dpVotes?.[dp] : undefined,
      });

      io.to("teacher").emit("session:students", getStudentList());
      io.to("teacher").emit("session:studentCount", session.students.size);
    });

    // ── Teacher joins ──
    socket.on("teacher:join", (callback?: (res: unknown) => void) => {
      socket.join("teacher");
      callback?.({
        success: true,
        currentSlide: session.currentSlide,
        currentStep: session.currentStep,
        currentDP: session.currentDP,
        students: getStudentList(),
        studentCount: session.students.size,
        voteTally: getVoteTally(session.activeVotingDP),
        voteCount: getVoteCount(session.activeVotingDP),
        votingOpen: session.votingOpen,
        activeVotingDP: session.activeVotingDP,
        resultsRevealed: session.resultsRevealed,
      });
    });

    // ── Teacher navigates slides ──
    socket.on("teacher:setSlide", (data: { slideId: number; step: number; dp: number }) => {
      session.currentSlide = data.slideId;
      session.currentStep = data.step ?? 0;
      session.currentDP = data.dp ?? 0;

      // Broadcast slide change to students (students only need to know if voting is open)
      io.to("students").emit("session:slideChanged", {
        slideId: data.slideId,
        votingOpen: session.votingOpen,
        activeVotingDP: session.activeVotingDP,
      });

      io.to("teacher").emit("session:slideChanged", {
        slideId: data.slideId,
        step: session.currentStep,
        votingOpen: session.votingOpen,
        activeVotingDP: session.activeVotingDP,
      });
    });

    // ── Teacher advances step within slide ──
    socket.on("teacher:setStep", (data: { step: number }) => {
      session.currentStep = data.step;
      io.to("teacher").emit("session:stepChanged", { step: data.step });
    });

    // ── Teacher opens voting for a specific DP ──
    socket.on("teacher:openVoting", (data: { dp: number }) => {
      session.votingOpen = true;
      session.activeVotingDP = data.dp;
      session.resultsRevealed = false;
      io.to("students").emit("session:votingStatus", {
        open: true,
        dp: data.dp,
      });
      io.to("teacher").emit("session:votingStatus", {
        open: true,
        dp: data.dp,
        voteCount: getVoteCount(data.dp),
        studentCount: session.students.size,
      });
    });

    // ── Teacher closes voting ──
    socket.on("teacher:closeVoting", () => {
      session.votingOpen = false;
      io.to("students").emit("session:votingStatus", { open: false, dp: session.activeVotingDP });
      io.to("teacher").emit("session:votingStatus", {
        open: false,
        dp: session.activeVotingDP,
        voteCount: getVoteCount(session.activeVotingDP),
      });
    });

    // ── Teacher reveals results ──
    socket.on("teacher:revealResults", () => {
      session.resultsRevealed = true;
      io.to("teacher").emit("session:voteTally", {
        dp: session.activeVotingDP,
        tally: getVoteTally(session.activeVotingDP),
        voteCount: getVoteCount(session.activeVotingDP),
        studentCount: session.students.size,
      });
    });

    // ── Teacher hides results ──
    socket.on("teacher:hideResults", () => {
      session.resultsRevealed = false;
      io.to("teacher").emit("session:resultsHidden", {});
    });

    // ── Teacher resets entire session ──
    socket.on("teacher:resetSession", () => {
      session.currentSlide = 1;
      session.currentStep = 0;
      session.currentDP = 0;
      session.votingOpen = false;
      session.activeVotingDP = 0;
      session.resultsRevealed = false;
      for (const dp of [1, 2, 3, 4]) {
        session.dpVotes[dp].clear();
      }
      for (const student of Array.from(session.students.values())) {
        student.dpVotes = {};
      }
      io.to("students").emit("session:reset", {});
      io.to("teacher").emit("session:reset", {});
    });

    // ── Teacher resets votes for a specific DP ──
    socket.on("teacher:resetDPVotes", (data: { dp: number }) => {
      const dp = data.dp;
      session.dpVotes[dp]?.clear();
      for (const student of Array.from(session.students.values())) {
        delete student.dpVotes[dp];
      }
      io.to("students").emit("session:dpVotesReset", { dp });
      io.to("teacher").emit("session:dpVotesReset", { dp });
    });

    // ── Student votes ──
    socket.on("student:vote", (data: { optionId: string; dp: number }, callback?: (res: unknown) => void) => {
      if (!session.votingOpen) {
        callback?.({ success: false, error: "Voting is not open" });
        return;
      }

      const dp = data.dp || session.activeVotingDP;
      if (dp !== session.activeVotingDP) {
        callback?.({ success: false, error: "Wrong decision point" });
        return;
      }

      const student = session.students.get(socket.id);
      if (!student) {
        callback?.({ success: false, error: "Not joined" });
        return;
      }

      if (student.dpVotes[dp] !== undefined) {
        callback?.({ success: false, error: "Already voted for this decision point" });
        return;
      }

      const validOptions = ["A", "B", "C"];
      if (!validOptions.includes(data.optionId)) {
        callback?.({ success: false, error: "Invalid option" });
        return;
      }

      student.dpVotes[dp] = data.optionId;
      session.dpVotes[dp].set(socket.id, data.optionId);

      callback?.({ success: true, optionId: data.optionId });

      io.to("teacher").emit("session:students", getStudentList());
      io.to("teacher").emit("session:voteCount", {
        dp,
        count: getVoteCount(dp),
      });

      if (session.resultsRevealed) {
        io.to("teacher").emit("session:voteTally", {
          dp,
          tally: getVoteTally(dp),
          voteCount: getVoteCount(dp),
          studentCount: session.students.size,
        });
      }
    });

    // ── Disconnect ──
    socket.on("disconnect", () => {
      console.log(`[Socket] Client disconnected: ${socket.id}`);
      // Keep student in session for reconnection
    });
  });

  return io;
}
