# GitHub README SDG Analyzer

A Node.js Express API that fetches the README of any public GitHub repository and classifies it against the **17 United Nations Sustainable Development Goals (SDGs)** using keyword-based text analysis.

## Features

- **Fetch README** — Accepts a GitHub URL, extracts the `owner/repo`, and retrieves the README via the GitHub API.
- **SDG Classification** — Scores the README text against all 17 SDGs and returns the top 3 matches.
- **Base64 Decoding** — Automatically decodes the raw Base64 content from GitHub into readable text.
- **Error Handling** — Returns clear JSON errors for missing parameters, invalid URLs, and repositories not found.
- **Request Logging** — Every incoming request is logged to the console with a timestamp.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Installation

```bash
cd services/github-readme-analyzer
npm install
```

### Running the Server

```bash
# Default port 3000
node server.js

# Or specify a custom port
PORT=3001 node server.js
```

The server will start at `http://localhost:<PORT>`.

### Running the Test Script

With the server running in one terminal, open another and run:

```bash
node test-repos.js
```

This will call the `/analyze` endpoint with several sample GitHub repositories and print the results.

---

## API Reference

### `GET /analyze`

Fetches a GitHub repository's README and returns its top SDG alignments.

| Parameter | Type   | Required | Description                              |
|-----------|--------|----------|------------------------------------------|
| `url`     | string | Yes      | Full GitHub repository URL               |

#### Example Request

```
GET http://localhost:3001/analyze?url=https://github.com/chaoss/UNSDG-classifier-tool
```

#### Example Response

```json
{
  "owner": "chaoss",
  "repo": "UNSDG-classifier-tool",
  "filename": "README.md",
  "path": "README.md",
  "size": 3746,
  "sdg": {
    "SDG 9: Industry, Innovation and Infrastructure": 12,
    "SDG 17: Partnerships for the Goals": 8,
    "SDG 4: Quality Education": 5
  },
  "readme": "# UNSDG Classifier Tool\n..."
}
```

#### Error Responses

| Status | Condition                  | Body                                                        |
|--------|----------------------------|-------------------------------------------------------------|
| 400    | Missing `url` parameter    | `{ "error": "Missing required query parameter: url", ... }` |
| 400    | Invalid GitHub URL format  | `{ "error": "Invalid GitHub URL. Expected format: ..." }`   |
| 404    | Repository not found       | `{ "error": "Repository or README not found for ..." }`     |
| 500    | Unexpected GitHub API error| `{ "error": "Internal server error" }`                      |

---

## How the Keyword Mapping Works

The classification engine lives in **`sdgMapper.js`** and uses a straightforward keyword-matching approach:

1. **Keyword Dictionary** — Each of the 17 SDGs is mapped to an array of 10–15 carefully chosen keywords. For example:
   - *SDG 13 (Climate Action)*: `climate`, `carbon`, `emissions`, `global warming`, `greenhouse`, …
   - *SDG 14 (Life Below Water)*: `ocean`, `marine`, `fish`, `coral`, `reef`, …

2. **Text Normalization** — The input text is converted to lowercase to ensure case-insensitive matching.

3. **Word-Boundary Matching** — Each keyword is matched using a regular expression with word boundaries (`\b`), which prevents partial matches (e.g., `"fish"` will not match inside `"selfish"`).

4. **Scoring** — Every occurrence of a keyword in the text increments that SDG's score. If `"climate"` appears 4 times, SDG 13 receives 4 points from that keyword alone.

5. **Ranking** — The scores are sorted in descending order, and the **top 3 SDGs** with scores greater than zero are returned. If no keywords match at all, the API returns `"No SDG alignment identified"`.

> **Note:** This is a lightweight heuristic approach. For production-grade classification, consider using NLP models or the existing UNSDG classifier backend in this repository.

---

## Project Structure

```
services/github-readme-analyzer/
├── package.json       # Dependencies and scripts
├── server.js          # Express API with /analyze endpoint
├── sdgMapper.js       # SDG keyword dictionary and classifyText()
├── test-repos.js      # Test script to verify the API
└── README.md          # This file
```

---

## License

This project is part of the [CHAOSS UNSDG Classifier Tool](https://github.com/chaoss/UNSDG-classifier-tool) and is licensed under the [MIT License](../../LICENSE).
