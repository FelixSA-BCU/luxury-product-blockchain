# Luxury Product Blockchain API
A Node.js REST API that uses blockchain technology and Proof-of-Work to create a verifiable and tamper-evident ownership history for luxury products.
The purpose of the project is to demonstrate how blockchain concepts can be applied to a non-financial business problem: preventing counterfeit luxury products and unauthorized ownership transfers.

## Problem
Luxury products such as watches, handbags, sneakers and artwork can be counterfeited or resold with unreliable ownership records.
This application creates a digital ledger where a product can first be registered and then transferred between owners.
Every transaction is validated before it can enter the pending transaction pool. Once transactions are mined, they are stored in blocks connected by cryptographic hashes.
This makes unauthorized state transitions detectable and provides a verifiable ownership history.

## Features
- Node.js and Express REST API
- SHA-256 hashing using Node.js `crypto`
- Proof-of-Work mining with a dynamic nonce
- Configurable mining difficulty using environment variables
- Genesis block
- Pending transaction pool
- Product registration
- Ownership transfers
- State validation before mining
- Duplicate product registration protection
- Unauthorized ownership transfer protection
- Full product ownership history
- Current owner verification
- Blockchain integrity validation
- Proof-of-Work validation
- Deterministic JSON serialization before hashing
- Centralized Express error handling
- HTTP status codes including 400, 404, 422 and 500
- Automated tests using Vitest and Supertest
- ES modules
- Separation of concerns using routes, controllers, middleware, engine and utilities

## Transaction Model
A product registration transaction can look like this:

```json
{
  "serialNumber": "ROLEX-SUB-9981",
  "action": "REGISTER",
  "fromAddress": null,
  "toAddress": "Rolex",
  "timestamp": 1772188800000
}
```

A transfer can look like this:

```json
{
  "serialNumber": "ROLEX-SUB-9981",
  "action": "TRANSFER",
  "fromAddress": "Rolex",
  "toAddress": "CollectorA",
  "timestamp": 1772188900000
}
```

Supported actions:
- `REGISTER`
- `TRANSFER`

## State Validation
Transactions are validated before they are added to the pending transaction pool.
The main business rules are:
1. A product cannot be registered more than once.
2. Only the current owner can transfer a product.
3. Required transaction fields must be provided.
4. Only supported transaction actions are accepted.
5. Invalid transactions are rejected before mining.

This prevents invalid state transitions from being written to the blockchain.

## Proof-of-Work
Each block contains:
- index
- timestamp
- transaction data
- previous block hash
- nonce
- hash

The `mineBlock()` method repeatedly increments the nonce and recalculates the SHA-256 hash until the hash begins with the required number of zeroes.

Example with difficulty 2:

```text
00...
```

Mining difficulty is configured through the environment variable:

```env
POW_DIFFICULTY=1
```

A low difficulty is recommended during development and testing.

## Deterministic Serialization
Before transaction data is hashed, it is serialized using a custom stable serialization utility.
Object keys are sorted recursively before serialization. This ensures that logically identical data produces the same serialized representation even if object keys were originally inserted in a different order.
This reduces the risk of hash mismatches caused by object key ordering.

## Blockchain Verification

`isChainValid()` verifies the integrity of the blockchain by checking:

1. Each stored block hash matches its recalculated hash.
2. Each block correctly references the hash of the previous block.
3. Each mined block satisfies the required Proof-of-Work difficulty.

If previously mined data is modified, validation fails.

## API Endpoints

### GET /api/chain
Returns the complete blockchain ledger.

```http
GET /api/chain
```

### POST /api/transactions
Validates and adds a transaction to the pending transaction pool.

```http
POST /api/transactions
Content-Type: application/json
```

Example body:

```json
{
  "serialNumber": "ROLEX-SUB-9981",
  "action": "REGISTER",
  "fromAddress": null,
  "toAddress": "Rolex",
  "timestamp": 1772188800000
}
```

### POST /api/mine

Mines all pending transactions into a new Proof-of-Work block.

```http
POST /api/mine
```

### GET /api/verify/:id

Returns the complete transaction history and current owner of a product.

Example:

```http
GET /api/verify/ROLEX-SUB-9981
```

## HTTP Error Handling
The API uses centralized Express error-handling middleware.
Examples of status codes used:

- `400 Bad Request` - malformed or incomplete transaction data
- `404 Not Found` - product or API route does not exist
- `422 Unprocessable Entity` - transaction is structurally valid but violates business/state rules
- `500 Internal Server Error` - unexpected server error

Example error response:

```json
{
  "error": "Only the current owner can transfer this product"
}
```

## Project Structure

```text
src/
├── controllers/
│   ├── chainController.js
│   ├── miningController.js
│   ├── transactionController.js
│   └── verificationController.js
├── engine/
│   ├── Block.js
│   └── Blockchain.js
├── middleware/
│   ├── errorHandler.js
│   └── notFound.js
├── routes/
│   ├── chainRoutes.js
│   ├── miningRoutes.js
│   ├── transactionRoutes.js
│   └── verificationRoutes.js
├── utils/
│   └── stableStringify.js
├── app.js
└── server.js

tests/
├── api.test.js
├── block.test.js
├── blockchain.test.js
└── stableStringify.test.js
```

The project separates blockchain logic, HTTP controllers, routes, middleware and utilities to keep responsibilities isolated.

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

Create a `.env` file based on `.env.example`:

```env
PORT=3000
POW_DIFFICULTY=1
```

Start the development server:

```bash
npm run dev
```

The API runs by default on port `3000`.

## Testing

Run the complete test suite:

```bash
npm run test:run
```

The project uses:

- Vitest for unit and integration testing
- Supertest for testing the Express REST API

The test suite covers hashing, Proof-of-Work, blockchain integrity, state validation, deterministic serialization, API endpoints and HTTP error handling.

## Test-Driven Development

Development was performed using a test-first RED → GREEN workflow.

Examples from the Git history include:

1. A failing test was added for SHA-256 block hashing before the hash implementation.
2. A failing Proof-of-Work test was added before implementing `mineBlock()`.
3. Failing transaction validation tests were added before implementing ownership and state rules.
4. A failing mining test was added before implementing pending transaction mining.
5. Failing blockchain integrity tests were added before implementing `isChainValid()`.
6. Failing Supertest API tests were added before implementing the corresponding Express endpoints.
7. A failing deterministic serialization test was added before integrating stable serialization into block hashing.
8. A failing Proof-of-Work integrity test was added before extending blockchain validation.

The Git commit history preserves the development process and demonstrates incremental implementation.

## Technologies

- Node.js
- Express
- Node.js Crypto
- dotenv
- Vitest
- Supertest
- JavaScript ES Modules

## Security and Integrity
No mined block is intentionally modified after being added to the blockchain.
Ownership changes are represented as new transactions rather than mutations of historical transactions.
Because each block contains the previous block's hash, changing historical data causes the blockchain integrity check to fail.
Proof-of-Work adds an additional computational integrity requirement to each mined block.
