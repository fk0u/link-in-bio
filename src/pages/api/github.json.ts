export const prerender = false; // Ensure this runs on the server

import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ request }) => {
  const token = import.meta.env.GITHUB_TOKEN;

  if (!token) {
    return new Response(JSON.stringify({ error: 'GITHUB_TOKEN is missing' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const headers = {
    'Authorization': `Bearer ${token}`,
    'User-Agent': 'Kou-Sozo-App',
    'Accept': 'application/vnd.github+json',
  };

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch('https://api.github.com/users/fk0u', { headers }),
      fetch('https://api.github.com/users/fk0u/repos?sort=updated&per_page=5', { headers })
    ]);

    if (!userRes.ok || !reposRes.ok) {
        throw new Error('Failed to fetch data from GitHub');
    }

    const userData = await userRes.json();
    const reposData = await reposRes.json();

    return new Response(JSON.stringify({ user: userData, repos: reposData }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to fetch GitHub data' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
