/**
 * test-repos.js
 * Calls the /analyze endpoint with sample GitHub repositories
 * to verify the SDG classification pipeline end-to-end.
 *
 * Usage:
 *   1. Start the server:  PORT=3001 node server.js
 *   2. In another terminal: node test-repos.js
 */

const axios = require("axios");

const BASE_URL = process.env.API_URL || "http://localhost:3001";

const testRepos = [
  {
    label: "Climate / Environment",
    url: "https://github.com/openclimatefix/nowcasting",
  },
  {
    label: "Coding Education",
    url: "https://github.com/freeCodeCamp/freeCodeCamp",
  },
  {
    label: "Healthcare / Disease",
    url: "https://github.com/disease-sh/API",
  },
  {
    label: "Ocean / Marine Science",
    url: "https://github.com/OceanParcels/parcels",
  },
  {
    label: "SDG Classifier (this repo)",
    url: "https://github.com/chaoss/UNSDG-classifier-tool",
  },
];

async function runTests() {
  console.log("=".repeat(60));
  console.log("  GitHub README → SDG Analyzer — Test Suite");
  console.log(`  Server: ${BASE_URL}`);
  console.log("=".repeat(60));

  for (const { label, url } of testRepos) {
    console.log(`\n${"─".repeat(60)}`);
    console.log(`📦  ${label}`);
    console.log(`    ${url}`);
    console.log("─".repeat(60));

    try {
      const { data } = await axios.get(`${BASE_URL}/analyze`, {
        params: { url },
      });

      console.log(`✅  ${data.owner}/${data.repo}  (${data.size} bytes)`);

      if (data.sdg.message) {
        console.log(`    ⚠️  ${data.sdg.message}`);
      } else {
        console.log("    Top SDG Matches:");
        for (const [sdg, score] of Object.entries(data.sdg)) {
          console.log(`      • ${sdg}: ${score} keyword hits`);
        }
      }
    } catch (err) {
      if (err.response) {
        console.log(`❌  HTTP ${err.response.status}: ${JSON.stringify(err.response.data)}`);
      } else {
        console.log(`❌  Network error: ${err.message}`);
      }
    }
  }

  console.log(`\n${"=".repeat(60)}`);
  console.log("  Tests complete.");
  console.log("=".repeat(60));
}

runTests();
