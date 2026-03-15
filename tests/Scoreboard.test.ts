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
        expect(summary[0].startTime).toBeTypeOf('number');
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
      it.todo('should properly update the score for an ongoing match');
      it.todo('should throw an error if the match is not found');
      it.todo('should throw an error if provided scores are negative');
    });

    describe('Finish match', () => {
      it.todo('should successfully remove an ongoing match from the scoreboard');
      it.todo('should gracefully handle attempts to finish a non-existent match');
    });

    describe('Get a summary', () => {
      it.todo('should return matches ordered by total score in descending order');
      it.todo(
        'should order matches with the same total score by recency (most recently started first)',
      );
      it.todo('should return an empty summary if no matches are in progress');
    });
  });
});
