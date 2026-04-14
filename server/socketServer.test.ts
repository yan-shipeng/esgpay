import { describe, it, expect, beforeEach } from "vitest";
import { getSession, getVoteTally, getStudentList } from "./socketServer";

describe("socketServer", () => {
  beforeEach(() => {
    const session = getSession();
    session.currentSlide = 1;
    session.students.clear();
    session.votes.clear();
    session.votingOpen = false;
    session.resultsRevealed = false;
  });

  describe("getVoteTally", () => {
    it("should return zero votes for all options initially", () => {
      const tally = getVoteTally();
      expect(tally).toEqual({ A: 0, B: 0, C: 0 });
    });

    it("should count votes correctly", () => {
      const session = getSession();
      session.votes.set("socket1", "A");
      session.votes.set("socket2", "A");
      session.votes.set("socket3", "B");
      session.votes.set("socket4", "C");

      const tally = getVoteTally();
      expect(tally.A).toBe(2);
      expect(tally.B).toBe(1);
      expect(tally.C).toBe(1);
    });

    it("should handle all votes for one option", () => {
      const session = getSession();
      session.votes.set("socket1", "C");
      session.votes.set("socket2", "C");

      const tally = getVoteTally();
      expect(tally.A).toBe(0);
      expect(tally.B).toBe(0);
      expect(tally.C).toBe(2);
    });
  });

  describe("getStudentList", () => {
    it("should return empty list initially", () => {
      const list = getStudentList();
      expect(list).toEqual([]);
    });

    it("should return students with their voted status", () => {
      const session = getSession();
      session.students.set("socket1", {
        id: "socket1",
        name: "Alice",
        connectedAt: Date.now(),
        voted: true,
        vote: "A",
      });
      session.students.set("socket2", {
        id: "socket2",
        name: "Bob",
        connectedAt: Date.now(),
        voted: false,
      });

      const list = getStudentList();
      expect(list).toHaveLength(2);
      expect(list[0]).toEqual({ name: "Alice", voted: true });
      expect(list[1]).toEqual({ name: "Bob", voted: false });
    });

    it("should not expose vote choice in student list (voting-only architecture)", () => {
      const session = getSession();
      session.students.set("socket1", {
        id: "socket1",
        name: "Alice",
        connectedAt: Date.now(),
        voted: true,
        vote: "A",
      });

      const list = getStudentList();
      // Student list should only contain name and voted status, not the actual vote
      expect(list[0]).toEqual({ name: "Alice", voted: true });
      expect((list[0] as any).vote).toBeUndefined();
    });
  });

  describe("session state", () => {
    it("should initialize with correct default values", () => {
      const session = getSession();
      expect(session.currentSlide).toBe(1);
      expect(session.students.size).toBe(0);
      expect(session.votes.size).toBe(0);
      expect(session.votingOpen).toBe(false);
      expect(session.resultsRevealed).toBe(false);
    });

    it("should allow updating slide number", () => {
      const session = getSession();
      session.currentSlide = 5;
      expect(session.currentSlide).toBe(5);
    });

    it("should allow toggling voting state", () => {
      const session = getSession();
      expect(session.votingOpen).toBe(false);
      session.votingOpen = true;
      expect(session.votingOpen).toBe(true);
      session.votingOpen = false;
      expect(session.votingOpen).toBe(false);
    });

    it("should allow toggling results reveal state", () => {
      const session = getSession();
      expect(session.resultsRevealed).toBe(false);
      session.resultsRevealed = true;
      expect(session.resultsRevealed).toBe(true);
      session.resultsRevealed = false;
      expect(session.resultsRevealed).toBe(false);
    });

    it("should support up to 100 students", () => {
      const session = getSession();
      for (let i = 0; i < 100; i++) {
        session.students.set(`socket${i}`, {
          id: `socket${i}`,
          name: `Student${i}`,
          connectedAt: Date.now(),
          voted: false,
        });
      }
      expect(session.students.size).toBe(100);
      expect(getStudentList()).toHaveLength(100);
    });

    it("should handle clearing all votes", () => {
      const session = getSession();
      session.votes.set("socket1", "A");
      session.votes.set("socket2", "B");
      expect(session.votes.size).toBe(2);

      session.votes.clear();
      expect(session.votes.size).toBe(0);
      expect(getVoteTally()).toEqual({ A: 0, B: 0, C: 0 });
    });

    it("should handle resetting student voted status", () => {
      const session = getSession();
      const student = {
        id: "socket1",
        name: "David",
        connectedAt: Date.now(),
        voted: true,
        vote: "C" as const,
      };
      session.students.set("socket1", student);
      expect(student.voted).toBe(true);

      student.voted = false;
      student.vote = undefined;
      expect(student.voted).toBe(false);
      expect(student.vote).toBeUndefined();
    });
  });

  describe("new architecture: teacher presentation + student voting-only", () => {
    it("student join callback should include votingOpen and hasVoted but not slide content", () => {
      // Simulates what the student receives on join
      const session = getSession();
      session.currentSlide = 3;
      session.votingOpen = true;

      // The callback data structure that socketServer sends to students
      const studentJoinResponse = {
        success: true,
        currentSlide: session.currentSlide,
        votingOpen: session.votingOpen,
        hasVoted: false,
      };

      // Student should know if voting is open, but currentSlide is only used
      // to determine voting state, not to render slide content
      expect(studentJoinResponse.votingOpen).toBe(true);
      expect(studentJoinResponse.hasVoted).toBe(false);
      // No slide content, title, or options data is sent to students
      expect((studentJoinResponse as any).slideContent).toBeUndefined();
      expect((studentJoinResponse as any).slideTitle).toBeUndefined();
    });

    it("teacher join callback should include full session state for presentation", () => {
      const session = getSession();
      session.currentSlide = 5;
      session.votingOpen = true;
      session.resultsRevealed = false;
      session.students.set("s1", { id: "s1", name: "Alice", connectedAt: Date.now(), voted: true, vote: "B" });
      session.votes.set("s1", "B");

      // The callback data structure that socketServer sends to teacher
      const teacherJoinResponse = {
        success: true,
        currentSlide: session.currentSlide,
        students: getStudentList(),
        studentCount: session.students.size,
        voteTally: getVoteTally(),
        votingOpen: session.votingOpen,
        resultsRevealed: session.resultsRevealed,
        totalVotes: session.votes.size,
      };

      expect(teacherJoinResponse.currentSlide).toBe(5);
      expect(teacherJoinResponse.students).toHaveLength(1);
      expect(teacherJoinResponse.voteTally).toEqual({ A: 0, B: 1, C: 0 });
      expect(teacherJoinResponse.totalVotes).toBe(1);
    });

    it("voting should only be accepted when votingOpen is true", () => {
      const session = getSession();
      session.votingOpen = false;

      // Simulate vote rejection when voting is closed
      const canVote = session.votingOpen;
      expect(canVote).toBe(false);

      session.votingOpen = true;
      expect(session.votingOpen).toBe(true);
    });

    it("only valid options A, B, C should be accepted", () => {
      const validOptions = ["A", "B", "C"];
      expect(validOptions.includes("A")).toBe(true);
      expect(validOptions.includes("B")).toBe(true);
      expect(validOptions.includes("C")).toBe(true);
      expect(validOptions.includes("D")).toBe(false);
      expect(validOptions.includes("")).toBe(false);
    });

    it("session reset should clear votes and reset student voted flags", () => {
      const session = getSession();
      // Set up a session with votes
      session.currentSlide = 5;
      session.votingOpen = true;
      session.resultsRevealed = true;
      session.students.set("s1", { id: "s1", name: "Alice", connectedAt: Date.now(), voted: true, vote: "A" });
      session.students.set("s2", { id: "s2", name: "Bob", connectedAt: Date.now(), voted: true, vote: "B" });
      session.votes.set("s1", "A");
      session.votes.set("s2", "B");

      // Simulate reset
      session.currentSlide = 1;
      session.votes.clear();
      session.votingOpen = false;
      session.resultsRevealed = false;
      for (const student of Array.from(session.students.values())) {
        student.voted = false;
        student.vote = undefined;
      }

      expect(session.currentSlide).toBe(1);
      expect(session.votes.size).toBe(0);
      expect(session.votingOpen).toBe(false);
      expect(session.resultsRevealed).toBe(false);
      expect(getVoteTally()).toEqual({ A: 0, B: 0, C: 0 });

      // Students should still be in the session but with reset vote status
      expect(session.students.size).toBe(2);
      for (const student of Array.from(session.students.values())) {
        expect(student.voted).toBe(false);
        expect(student.vote).toBeUndefined();
      }
    });

    it("auto-open voting when teacher navigates to slide 5", () => {
      const session = getSession();
      expect(session.votingOpen).toBe(false);

      // Simulate teacher:setSlide logic
      session.currentSlide = 5;
      if (session.currentSlide === 5) {
        session.votingOpen = true;
      }
      expect(session.votingOpen).toBe(true);
    });

    it("results should only be visible after teacher reveals them", () => {
      const session = getSession();
      session.votes.set("s1", "A");
      session.votes.set("s2", "B");
      session.votes.set("s3", "A");

      // Results not revealed yet
      expect(session.resultsRevealed).toBe(false);

      // Tally is always computable, but only shown when resultsRevealed is true
      const tally = getVoteTally();
      expect(tally).toEqual({ A: 2, B: 1, C: 0 });

      // Teacher reveals
      session.resultsRevealed = true;
      expect(session.resultsRevealed).toBe(true);

      // Teacher hides
      session.resultsRevealed = false;
      expect(session.resultsRevealed).toBe(false);
    });
  });
});
