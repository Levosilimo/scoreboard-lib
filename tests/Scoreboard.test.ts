import { describe, it, expect, beforeEach } from 'vitest';
import { Scoreboard } from '../src/Scoreboard.js';

describe('Live Football World Cup Scoreboard', () => {
  let scoreboard: Scoreboard;

  beforeEach(() => {
    scoreboard = new Scoreboard();
  });

  describe('Core Operations', () => {
    describe('Start a new match', () => {
      it('should start a match with an initial score of 0 - 0', () => {
        scoreboard.startMatch('Mexico', 'Canada');

        const summary = scoreboard.getSummary();

        expect(summary.length).toBe(1);
        expect(summary[0]).toEqual(
          expect.objectContaining({
            homeTeam: 'Mexico',
            awayTeam: 'Canada',
            homeScore: 0,
            awayScore: 0,
          }),
        );
        expect(summary[0].sequenceNumber).toBeTypeOf('number');
      });

      it('should throw an error if home or away team is already playing', () => {
        scoreboard.startMatch('Mexico', 'Canada');
        expect(() => scoreboard.startMatch('Mexico', 'Germany')).toThrow('Team is already playing');
        expect(() => scoreboard.startMatch('Germany', 'Canada')).toThrow('Team is already playing');
      });

      it('should throw an error for empty team names', () => {
        expect(() => scoreboard.startMatch('', 'Canada')).toThrow('Team names cannot be empty');
        expect(() => scoreboard.startMatch('Mexico', '')).toThrow('Team names cannot be empty');
      });
    });

    describe('Update score', () => {
      it('should properly update the score for an ongoing match', () => {
        scoreboard.startMatch('Mexico', 'Canada');
        scoreboard.updateScore('Mexico', 'Canada', 0, 5);

        const summary = scoreboard.getSummary();
        expect(summary[0].homeScore).toBe(0);
        expect(summary[0].awayScore).toBe(5);
      });

      it('should throw an error if the match is not found', () => {
        expect(() => scoreboard.updateScore('Spain', 'Brazil', 1, 1)).toThrow('Match not found');
      });

      it('should throw an error if provided scores are negative', () => {
        scoreboard.startMatch('Mexico', 'Canada');
        expect(() => scoreboard.updateScore('Mexico', 'Canada', -1, 0)).toThrow(
          'Scores cannot be negative',
        );
        expect(() => scoreboard.updateScore('Mexico', 'Canada', 0, -5)).toThrow(
          'Scores cannot be negative',
        );
      });
    });

    describe('Finish match', () => {
      it('should successfully remove an ongoing match from the scoreboard', () => {
        scoreboard.startMatch('Mexico', 'Canada');
        scoreboard.finishMatch('Mexico', 'Canada');

        expect(scoreboard.getSummary().length).toBe(0);
      });

      it('should gracefully handle attempts to finish a non-existent match', () => {
        expect(() => scoreboard.finishMatch('Unknown', 'Team')).toThrow('Match not found');
      });
    });

    describe('Get a summary', () => {
      it('should return matches ordered by total score in descending order', () => {
        scoreboard.startMatch('Mexico', 'Canada');
        scoreboard.updateScore('Mexico', 'Canada', 0, 5);

        scoreboard.startMatch('Spain', 'Brazil');
        scoreboard.updateScore('Spain', 'Brazil', 10, 2);

        const summary = scoreboard.getSummary();
        expect(summary[0].homeTeam).toBe('Spain');
        expect(summary[1].homeTeam).toBe('Mexico');
      });

      it('should order matches with the same total score by recency (most recently started first)', () => {
        scoreboard.startMatch('Spain', 'Brazil');
        scoreboard.updateScore('Spain', 'Brazil', 10, 2);

        scoreboard.startMatch('Uruguay', 'Italy');
        scoreboard.updateScore('Uruguay', 'Italy', 6, 6);

        const summary = scoreboard.getSummary();
        expect(summary[0].homeTeam).toBe('Uruguay');
        expect(summary[1].homeTeam).toBe('Spain');
      });

      it('should return an empty summary if no matches are in progress', () => {
        expect(scoreboard.getSummary().length).toBe(0);
      });
    });
  });
});
