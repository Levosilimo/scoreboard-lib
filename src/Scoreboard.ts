export interface Match {
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  startTime: number;
}

export class Scoreboard {
  private matches: Map<string, Match> = new Map();

  startMatch(homeTeam: string, awayTeam: string): void {
    if (!homeTeam.trim() || !awayTeam.trim()) {
      throw new Error('Team names cannot be empty');
    }

    const isPlaying = Array.from(this.matches.values()).some(
      (m) =>
        m.homeTeam === homeTeam ||
        m.awayTeam === homeTeam ||
        m.homeTeam === awayTeam ||
        m.awayTeam === awayTeam,
    );

    if (isPlaying) {
      throw new Error('Team is already playing');
    }

    const match: Match = {
      homeTeam,
      awayTeam,
      homeScore: 0,
      awayScore: 0,
      startTime: Date.now(),
    };
    this.matches.set(`${homeTeam}-${awayTeam}`, match);
  }

  updateScore(homeTeam: string, awayTeam: string, homeScore: number, awayScore: number): void {
    if (homeScore < 0 || awayScore < 0) {
      throw new Error('Scores cannot be negative');
    }

    const match = this.matches.get(`${homeTeam}-${awayTeam}`);
    if (!match) {
      throw new Error('Match not found');
    }

    match.homeScore = homeScore;
    match.awayScore = awayScore;
  }

  getSummary(): Match[] {
    return Array.from(this.matches.values());
  }
}
