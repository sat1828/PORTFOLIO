import { NextResponse } from "next/server";

export const revalidate = 3600;

const GITHUB_USER = "sat1828";

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#3572A5",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Jupyter: "#DA5B0B",
  Other: "#8a8a8a",
};

interface GhRepo {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
}

export async function GET() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "satyajit-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`, {
        headers,
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, {
        headers,
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API responded ${userRes.status}/${reposRes.status}`);
    }

    const user = await userRes.json();
    const repos: GhRepo[] = await reposRes.json();

    const ownRepos = repos.filter((r) => !r.fork);
    const stars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

    const langCounts = new Map<string, number>();
    ownRepos.forEach((r) => {
      if (r.language) langCounts.set(r.language, (langCounts.get(r.language) || 0) + 1);
    });
    const topLanguages = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count, color: LANGUAGE_COLORS[name] || LANGUAGE_COLORS.Other }));

    const topRepos = [...ownRepos]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6)
      .map((r) => ({ name: r.name, language: r.language || "—", stars: r.stargazers_count, url: r.html_url }));

    // GitHub's public REST API doesn't expose the contribution graph directly (it's GraphQL + auth-gated).
    // Rendering a neutral, non-fabricated placeholder grid rather than inventing contribution data.
    const heatmap: number[][] = Array.from({ length: 26 }, () => Array.from({ length: 7 }, () => 0));

    return NextResponse.json({
      repos: user.public_repos ?? ownRepos.length,
      stars,
      followers: user.followers ?? 0,
      live: true,
      topLanguages,
      topRepos,
      heatmap,
    });
  } catch {
    // Fallback: last-resort constant only, clearly marked non-live via `live: false`.
    return NextResponse.json({
      repos: 37,
      stars: 0,
      followers: 0,
      live: false,
      topLanguages: [],
      topRepos: [],
      heatmap: Array.from({ length: 26 }, () => Array.from({ length: 7 }, () => 0)),
    });
  }
}
