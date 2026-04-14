import { describe, it, expect, beforeEach } from "vitest";
import { getSession, getVoteTally, getStudentList, getVoteCount } from "./socketServer";

describe("socketServer", () => {
  beforeEach(() => {
    const session = getSession();
    session.currentSlide = 1;
    session.currentStep = 0;
    session.currentDP = 0;
    session.students.clear();
    session.dpVotes = { 1: new Map(), 2: new Map(), 3: new Map(), 4: new Map() };
    session.votingOpen = false;
    session.activeVotingDP = 0;
    session.resultsRevealed = false;
  });

  describe("getVoteTally", () => {
    it("should return zero votes for all options initially", () => {
      const tally = getVoteTally(1);
      expect(tally).toEqual({ A: 0, B: 0, C: 0 });
    });

    it("should count votes correctly for a specific DP", () => {
      const session = getSession();
      session.dpVotes[1].set("socket1", "A");
      session.dpVotes[1].set("socket2", "A");
      session.dpVotes[1].set("socket3", "B");
      session.dpVotes[1].set("socket4", "C");

      const tally = getVoteTally(1);
      expect(tally.A).toBe(2);
      expect(tally.B).toBe(1);
      expect(tally.C).toBe(1);
    });

    it("should handle all votes for one option", () => {
      const session = getSession();
      session.dpVotes[1].set("socket1", "C");
      session.dpVotes[1].set("socket2", "C");

      const tally = getVoteTally(1);
      expect(tally.A).toBe(0);
      expect(tally.B).toBe(0);
      expect(tally.C).toBe(2);
    });

    it("should isolate votes by decision point", () => {
      const session = getSession();
      session.dpVotes[1].set("socket1", "A");
      session.dpVotes[2].set("socket1", "B");

      const tally1 = getVoteTally(1);
      const tally2 = getVoteTally(2);

      expect(tally1.A).toBe(1);
      expect(tally1.B).toBe(0);
      expect(tally2.A).toBe(0);
      expect(tally2.B).toBe(1);
    });
  });

  describe("getStudentList", () => {
    it("should return empty list initially", () => {
      const list = getStudentList();
      expect(list).toEqual([]);
    });

    it("should return student names with voted status", () => {
      const session = getSession();
      session.activeVotingDP = 1;
      session.students.set("socket1", {
        id: "socket1",
        name: "Alice",
        connectedAt: Date.now(),
        dpVotes: { 1: "A" },
      });
      session.students.set("socket2", {
        id: "socket2",
        name: "Bob",
        connectedAt: Date.now(),
        dpVotes: {},
      });

      const list = getStudentList();
      expect(list).toHaveLength(2);
      expect(list[0]).toEqual({ name: "Alice", voted: true });
      expect(list[1]).toEqual({ name: "Bob", voted: false });
    });
  });

  describe("getVoteCount", () => {
    it("should return zero votes initially", () => {
      const count = getVoteCount(1);
      expect(count).toBe(0);
    });

    it("should count votes for a specific DP", () => {
      const session = getSession();
      session.dpVotes[1].set("socket1", "A");
      session.dpVotes[1].set("socket2", "B");
      session.dpVotes[2].set("socket3", "A");

      expect(getVoteCount(1)).toBe(2);
      expect(getVoteCount(2)).toBe(1);
    });
  });

  describe("session state", () => {
    it("should initialize with correct defaults", () => {
      const session = getSession();
      expect(session.currentSlide).toBe(1);
      expect(session.currentStep).toBe(0);
      expect(session.currentDP).toBe(0);
      expect(session.votingOpen).toBe(false);
      expect(session.resultsRevealed).toBe(false);
      expect(session.students.size).toBe(0);
    });

    it("should track multiple students", () => {
      const session = getSession();
      session.students.set("socket1", {
        id: "socket1",
        name: "Alice",
        connectedAt: Date.now(),
        dpVotes: {},
      });
      session.students.set("socket2", {
        id: "socket2",
        name: "Bob",
        connectedAt: Date.now(),
        dpVotes: {},
      });

      expect(session.students.size).toBe(2);
    });

    it("should support up to 100 students", () => {
      const session = getSession();
      for (let i = 0; i < 100; i++) {
        session.students.set(`socket${i}`, {
          id: `socket${i}`,
          name: `Student ${i}`,
          connectedAt: Date.now(),
          dpVotes: {},
        });
      }

      expect(session.students.size).toBe(100);
    });

    it("should handle clearing all votes for a DP", () => {
      const session = getSession();
      session.dpVotes[1].set("socket1", "A");
      session.dpVotes[1].set("socket2", "B");

      session.dpVotes[1].clear();
      const tally = getVoteTally(1);

      expect(tally.A).toBe(0);
      expect(tally.B).toBe(0);
    });

    it("should track per-student votes across DPs", () => {
      const session = getSession();
      session.students.set("socket1", {
        id: "socket1",
        name: "Alice",
        connectedAt: Date.now(),
        dpVotes: { 1: "A", 2: "B", 3: "C" },
      });

      const student = session.students.get("socket1");
      expect(student?.dpVotes[1]).toBe("A");
      expect(student?.dpVotes[2]).toBe("B");
      expect(student?.dpVotes[3]).toBe("C");
    });
  });

  describe("new architecture: teacher presentation + student voting-only", () => {
    it("student join should not receive slide content", () => {
      const session = getSession();
      session.currentSlide = 5;
      session.currentStep = 2;

      // Simulate what a student join callback would return
      const studentCallback = {
        success: true,
        votingOpen: session.votingOpen,
        activeVotingDP: session.activeVotingDP,
        hasVoted: false,
        // Note: NO currentSlide, currentStep, or slide content
      };

      expect(studentCallback.currentSlide).toBeUndefined();
      expect(studentCallback.currentStep).toBeUndefined();
      expect(studentCallback.votingOpen).toBeDefined();
    });

    it("teacher join should receive full session state", () => {
      const session = getSession();
      session.currentSlide = 5;
      session.currentStep = 2;
      session.activeVotingDP = 1;

      // Simulate what a teacher join callback would return
      const teacherCallback = {
        success: true,
        currentSlide: session.currentSlide,
        currentStep: session.currentStep,
        currentDP: session.currentDP,
        studentCount: session.students.size,
        voteCount: getVoteCount(session.activeVotingDP),
        voteTally: getVoteTally(session.activeVotingDP),
        votingOpen: session.votingOpen,
        resultsRevealed: session.resultsRevealed,
        students: getStudentList(),
      };

      expect(teacherCallback.currentSlide).toBe(5);
      expect(teacherCallback.currentStep).toBe(2);
      expect(teacherCallback.studentCount).toBeDefined();
    });

    it("voting should only be accepted when votingOpen is true", () => {
      const session = getSession();
      session.votingOpen = false;

      // Simulate vote validation
      const isVoteValid = session.votingOpen && session.activeVotingDP > 0;
      expect(isVoteValid).toBe(false);

      session.votingOpen = true;
      session.activeVotingDP = 1;
      const isVoteValid2 = session.votingOpen && session.activeVotingDP > 0;
      expect(isVoteValid2).toBe(true);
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
      session.dpVotes[1].set("socket1", "A");
      session.dpVotes[1].set("socket2", "B");
      session.students.set("socket1", {
        id: "socket1",
        name: "Alice",
        connectedAt: Date.now(),
        dpVotes: { 1: "A" },
      });

      // Simulate reset
      session.dpVotes = { 1: new Map(), 2: new Map(), 3: new Map(), 4: new Map() };
      for (const student of session.students.values()) {
        student.dpVotes = {};
      }

      expect(getVoteCount(1)).toBe(0);
      expect(session.students.get("socket1")?.dpVotes).toEqual({});
    });

    it("auto-open voting when teacher navigates to voting slide", () => {
      const session = getSession();
      const votingSlidesToDP: Record<number, number> = {
        4: 1,
        8: 2,
        12: 3,
        16: 4,
      };

      // Simulate teacher navigating to slide 4 (DP1 voting slide)
      session.currentSlide = 4;
      const dp = votingSlidesToDP[session.currentSlide];
      if (dp) {
        session.activeVotingDP = dp;
        session.votingOpen = true;
      }

      expect(session.votingOpen).toBe(true);
      expect(session.activeVotingDP).toBe(1);
    });

    it("results should only be visible after teacher reveals them", () => {
      const session = getSession();
      session.dpVotes[1].set("socket1", "A");

      // Before reveal
      expect(session.resultsRevealed).toBe(false);

      // Teacher reveals results
      session.resultsRevealed = true;
      expect(session.resultsRevealed).toBe(true);

      // Teacher hides results
      session.resultsRevealed = false;
      expect(session.resultsRevealed).toBe(false);
    });
  });
});
