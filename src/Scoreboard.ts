export interface Match {
  readonly homeTeam: string;
  readonly awayTeam: string;
  homeScore: number;
  awayScore: number;
  readonly sequenceNumber: number;
}

export class Scoreboard {
  private readonly matches: Map<string, Match> = new Map();
  private readonly activeTeams = new Set<string>();
  private nextSequence = 0;

  startMatch(homeTeam: string, awayTeam: string): void {
    const home = homeTeam.trim();
    const away = awayTeam.trim();

    if (!home || !away) {
      throw new Error('Team names cannot be empty');
    }

    if (this.activeTeams.has(home) || this.activeTeams.has(away)) {
      throw new Error('Team is already playing');
    }

    const key = this.getMatchKey(home, away);
    const match: Match = {
      homeTeam: home,
      awayTeam: away,
      homeScore: 0,
      awayScore: 0,
      sequenceNumber: this.nextSequence++,
    };

    this.matches.set(key, match);
    this.activeTeams.add(home);
    this.activeTeams.add(away);
  }

  updateScore(homeTeam: string, awayTeam: string, homeScore: number, awayScore: number): void {
    if (homeScore < 0 || awayScore < 0) {
      throw new Error('Scores cannot be negative');
    }

    const match = this.matches.get(this.getMatchKey(homeTeam, awayTeam));
    if (!match) {
      throw new Error('Match not found');
    }

    match.homeScore = homeScore;
    match.awayScore = awayScore;
  }

  finishMatch(homeTeam: string, awayTeam: string): void {
    const key = this.getMatchKey(homeTeam, awayTeam);
    const match = this.matches.get(key);

    if (!match) {
      throw new Error('Match not found');
    }

    this.matches.delete(key);
    this.activeTeams.delete(match.homeTeam);
    this.activeTeams.delete(match.awayTeam);
  }

  getSummary(): Match[] {
    return Array.from(this.matches.values()).sort((a, b) => {
      const totalA = a.homeScore + a.awayScore;
      const totalB = b.homeScore + b.awayScore;

      if (totalA !== totalB) {
        return totalB - totalA;
      }

      return b.sequenceNumber - a.sequenceNumber;
    });
  }

  private getMatchKey(home: string, away: string): string {
    return `${home.trim()}-${away.trim()}`;
  }
}
