const express = require("express");
const { Octokit } = require("@octokit/rest");
const { classifyText } = require("./sdgMapper");

const app = express();
const PORT = process.env.PORT || 3000;
const octokit = new Octokit();

// Middleware: log every incoming request URL to the console
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

/**
 * Parse a GitHub URL to extract the owner and repo name.
 * Supports formats like:
 *   https://github.com/octocat/Hello-World
 *   https://github.com/octocat/Hello-World.git
 *   https://github.com/octocat/Hello-World/tree/main/src
 */
function parseGitHubUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "github.com") return null;

    const segments = parsed.pathname
      .replace(/\.git$/, "")
      .split("/")
      .filter(Boolean);

    if (segments.length < 2) return null;
    return { owner: segments[0], repo: segments[1] };
  } catch {
    return null;
  }
}

// GET /analyze?url=https://github.com/owner/repo
app.get("/analyze", async (req, res) => {
  const { url } = req.query;

  // Validate the query parameter
  if (!url) {
    return res.status(400).json({
      error: "Missing required query parameter: url",
      usage: "GET /analyze?url=https://github.com/owner/repo",
    });
  }

  // Parse owner and repo from the URL
  const parsed = parseGitHubUrl(url);
  if (!parsed) {
    return res.status(400).json({
      error:
        "Invalid GitHub URL. Expected format: https://github.com/owner/repo",
    });
  }

  const { owner, repo } = parsed;

  try {
    // Fetch README.md via the GitHub API
    const { data } = await octokit.repos.getReadme({ owner, repo });

    // Decode the Base64-encoded content to a readable UTF-8 string
    const readmeContent = Buffer.from(data.content, "base64").toString("utf-8");

    // Classify the README text against the 17 UN SDGs
    const allScores = classifyText(readmeContent);

    // Sort by score descending and pick the top 3
    const sorted = Object.entries(allScores)
      .filter(([, score]) => score > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    // Build the normalized SDG output
    let sdg;
    if (sorted.length === 0) {
      sdg = { message: "No SDG alignment identified" };
    } else {
      sdg = Object.fromEntries(sorted);
    }

    return res.json({
      owner,
      repo,
      filename: data.name,
      path: data.path,
      size: data.size,
      sdg,
      readme: readmeContent,
    });
  } catch (err) {
    if (err.status === 404) {
      return res.status(404).json({
        error: `Repository or README not found for ${owner}/${repo}`,
      });
    }
    console.error("GitHub API error:", err.message);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
