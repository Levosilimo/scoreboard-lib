# Live Football World Cup Scoreboard

A simple, in-memory library for tracking ongoing football matches and their scores, designed with TDD and clean code practices in mind.

## Assumptions

- **Match Uniqueness:** A match is uniquely identified by the combination of the home and away team names.
- **Input Validation:** The library assumes team names are non-empty strings. Scores are expected to be non-negative integers.
- **Data Integrity:** As an in-memory store, the scoreboard is volatile and resets when the process terminates.
- **Sorting Logic:** In the event of a total score tie, the match started _most recently_ is prioritized.

## Implementation Details

The library follows an object-oriented approach:

- `Scoreboard`: The main entry point responsible for managing the lifecycle of matches.
- `Match`: A domain entity encapsulating the state of a single game.
- **Storage:** Matches are stored in an internal collection (`Map` or `Array`) optimized for retrieval and sorting.

## Getting Started

### Prerequisites

- [pnpm](https://pnpm.io/) (latest version recommended)
- Node.js 24.14.0 (LTS)

### Installation

```bash
pnpm install

```

### Running Tests

We use **Vitest** for our test suite. To run the tests and verify the implementation:

```bash
pnpm test

```

To check code coverage:

```bash
pnpm test:coverage

```

## Design Decisions & SOLID Principles

- **Single Responsibility:** The `Scoreboard` class handles management, while the `Match` class maintains state.
- **Open/Closed Principle:** The logic for sorting is encapsulated, allowing for future changes (e.g., adding different tournament rules) without modifying the core `Scoreboard` logic.
- **Interface Segregation:** The library exposes a clear, minimal API for the consumer.

## API Usage

_(Example usage to be updated once implemented)_

```typescript
import { Scoreboard } from 'scoreboard-lib';

const scoreboard = new Scoreboard();
scoreboard.startMatch('Mexico', 'Canada');
scoreboard.updateScore('Mexico', 'Canada', 0, 5);
const summary = scoreboard.getSummary();
```
