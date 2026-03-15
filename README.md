# Live Football World Cup Scoreboard

A simple, in-memory library for tracking football matches and scores. Developed using a strict TDD workflow with Roo Code and Gemini 3 Flash to ensure full test coverage and algorithmic efficiency.

## Assumptions

- **Uniqueness:** A match is uniquely identified by its home and away team pair.
- **Concurrency:** A single team cannot participate in multiple matches simultaneously.
- **Validation:** Input is trimmed. Empty names or negative scores are rejected.
- **Volatility:** State is stored in memory and resets on process termination.

## Implementation Details

### **State Management:**

- `Map<string, Match>`: Stores match data. Provides _O(1)_ lookup for updates and finishes.
- `Set<string>`: Tracks active teams. Ensures _O(1)_ validation for team availability during `startMatch`.

### **Deterministic Sorting:**

- Uses an internal `sequenceNumber` (incrementing integer). This ensures a stable and predictable "most recently started" summary order even if matches are initialized in rapid succession.
- When `getSummary()` is called, the library flattens the internal Map and applies a stable sort:
  1. **Primary:** Total Score (Sum of home and away) in descending order.
  2. **Secondary:** `sequenceNumber` in descending order to prioritize the most recent match.

### **Testing:**

- 100% branch and statement coverage using **Vitest**.
- The test suite validates both happy paths and edge cases (duplicate teams, negative scores, empty strings).

## Getting Started

### Prerequisites

- **Node.js**: >= 24.14.0
- **Package Manager**: [pnpm](https://pnpm.io/)

### Commands

```bash
pnpm install          # Install dependencies
pnpm test             # Run test suite
pnpm test:coverage    # View coverage report (100%)

```

## Library Usage

```typescript
import { Scoreboard } from 'scoreboard-lib';

const scoreboard = new Scoreboard();

// Start a match (initializes at 0-0)
scoreboard.startMatch('Mexico', 'Canada');

// Update scores
scoreboard.updateScore('Mexico', 'Canada', 0, 5);

// Get ordered summary
const summary = scoreboard.getSummary();

// Remove match from the board
scoreboard.finishMatch('Mexico', 'Canada');
```
