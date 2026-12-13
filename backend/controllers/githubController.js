import { env } from "../config/env.js";
async function gh(path) {
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (env.githubToken) headers.Authorization = `Bearer ${env.githubToken}`;
  const r = await fetch(`https://api.github.com${path}`, { headers });
  if (!r.ok)
    throw Object.assign(new Error(`GitHub API returned ${r.status}`), {
      status: 502,
    });
  return r.json();
}
export async function profile(req, res) {
  if (!env.githubUsername)
    return res
      .status(400)
      .json({ message: "GITHUB_USERNAME is not configured" });
  res.json({
    profile: await gh(`/users/${encodeURIComponent(env.githubUsername)}`),
  });
}
export async function repos(req, res) {
  if (!env.githubUsername)
    return res
      .status(400)
      .json({ message: "GITHUB_USERNAME is not configured" });
  res.json({
    repos: await gh(
      `/users/${encodeURIComponent(env.githubUsername)}/repos?sort=updated&per_page=30`,
    ),
  });
}
