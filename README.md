# @cypherab01/utils

A collection of TypeScript utilities for everyday development.

## Installation

```bash
npm install @cypherab01/utils
```

## Usage

```typescript
import { waitSeconds } from "@cypherab01/utils";

// Wait for 2 seconds
await waitSeconds(2);
console.log("Done waiting!");
```

## API

### `waitSeconds(seconds: number): Promise<void>`

Returns a promise that resolves after the specified number of seconds.

## License

MIT
