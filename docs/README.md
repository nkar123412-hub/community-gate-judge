# Community Gate Judge Implementation

A reference implementation of the open Judge interface for the RustChain Community Gate.

## Overview

This project provides a professional TypeScript implementation of a Judge node, which allows the community to verify staking evidence and issue signed verdicts.

## Features

- **Judge Interface**: Implements the standard `evaluate` and `submitVerdict` methods.
- **Cryptographic Security**: Uses Ed25519 signatures via `tweetnacl` to ensure verdicts are authentic and non-repudiable.
- **Type Safety**: Full TypeScript implementation with strict types for Verdicts and Requests.

## Installation

```bash
git clone https://github.com/nkar123412-hub/community-gate-judge.git
cd community-gate-judge
npm install
npm run build
```

## Usage

```typescript
import CommunityJudge from './src/index.js';

const judge = new CommunityJudge('your_private_key_hex');
const response = await judge.evaluate({
  box_id: '...',
  proposition: '...',
  evidence: '...'
});

console.log(response.verdict);
```

## Technical Specs

- **Language**: TypeScript / Node.js
- **Signature Scheme**: Ed25519 (tweetnacl)
- **API Gateway**: Integrated with `https://api.rustchain.org/v1/gate`
