#!/usr/bin/env node
import { execFileSync } from "node:child_process";

const run = (args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const arg = (name) => process.argv.includes(name);
const root = run(["rev-parse", "--show-toplevel"]);
const current = run(["rev-parse", "HEAD"]);
const upstream = run(["config", "--get", "remote.upstream.url"]);
if (!upstream) throw new Error("remote.upstream is not configured");

if (arg("--fetch")) run(["fetch", "--tags", "--prune", "upstream"]);
const tags = run(["tag", "--list", "v*", "--sort=-version:refname"]).split(/\r?\n/).filter(Boolean);
const latest = tags[0] ?? "none";
const latestSha = latest === "none" ? "none" : run(["rev-list", "-n", "1", latest]);
const dirty = run(["status", "--porcelain"]);
console.log(JSON.stringify({ root, upstream, current, latestStableTag: latest, latestStableSha: latestSha, dirty: Boolean(dirty), dryRun: !arg("--apply") }, null, 2));
if (arg("--apply")) {
  throw new Error("Automatic integration is intentionally disabled. Create a reviewed branch, merge the pinned tag, resolve conflicts, and run the full checks before release.");
}
