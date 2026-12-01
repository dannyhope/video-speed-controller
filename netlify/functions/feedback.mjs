// Public feedback endpoint (POST /api/feedback).
// Accepts the same fields as the HTML form and files a GitHub issue
// labelled `feedback` (plus `has-diagnostics` when ticked).
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { formatIssue } = require('./_shared/format-issue.js');

const THANKS = '/thanks/';

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  const wantsJson =
    (req.headers.get('accept') || '').includes('application/json') ||
    req.headers.get('x-requested-with') === 'fetch';

  const done = (status, extra = {}) =>
    wantsJson
      ? new Response(JSON.stringify({ ok: status < 400, ...extra }), {
          status,
          headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
        })
      : status < 400
        ? new Response(null, { status: 303, headers: { Location: THANKS } })
        : new Response(
            'Sorry, your feedback did not send. Please try again, or open https://dannyhope.co.uk/feedback.',
            { status },
          );

  let data;
  try {
    data = Object.fromEntries(new URLSearchParams(await req.text()));
  } catch {
    return done(400);
  }

  if (data['bot-field']) return done(200); // honeypot: pretend success
  if (!String(data.message || '').trim()) return done(400);

  const token = process.env.GITHUB_FEEDBACK_TOKEN;
  const repo = process.env.FEEDBACK_REPO;
  if (!token || !repo) {
    console.error('feedback: GITHUB_FEEDBACK_TOKEN or FEEDBACK_REPO not set');
    return done(500, { error: 'not configured' });
  }

  const issue = formatIssue({ data, created_at: new Date().toISOString() });
  const res = await fetch(`https://api.github.com/repos/${repo}/issues`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      'User-Agent': 'video-speed-controller-feedback',
    },
    body: JSON.stringify(issue),
  });

  if (!res.ok) {
    console.error('feedback: GitHub responded', res.status, await res.text());
    return done(500, { upstream: res.status });
  }

  console.log('feedback: created issue', (await res.json()).html_url);
  return done(200);
};

export const config = { path: '/api/feedback' };
