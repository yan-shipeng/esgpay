import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { getSession, getVoteTally, getStudentList } from "./socketServer";

describe("socketServer", () => {
  beforeEach(() => {
    // Reset session state before each test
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

    it("should handle students with same name", () => {
      const session = getSession();
      session.students.set("socket1", {
        id: "socket1",
        name: "Charlie",
        connectedAt: Date.now(),
        voted: true,
        vote: "B",
      });
      session.students.set("socket2", {
        id: "socket2",
        name: "Charlie",
        connectedAt: Date.now(),
        voted: false,
      });

      const list = getStudentList();
      expect(list).toHaveLength(2);
      expect(list.every((s) => s.name === "Charlie")).toBe(true);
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
});
