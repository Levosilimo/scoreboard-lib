import { describe, it, expect } from 'vitest';

describe('Live Football World Cup Scoreboard', () => {
  describe('Environment verification', () => {
    it('should run tests in the configured environment', () => {
      expect(typeof describe).toBe('function');
    });
  });

  describe('Core Operations', () => {
    describe('Start a new match', () => {
      it.todo('should start a match with an initial score of 0 - 0');
      it.todo('should throw an error if home or away team is already playing');
      it.todo('should throw an error for invalid or empty team names');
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
