'use strict';
// Netlify event function: runs on every verified form submission on this site.
// Only the `feedback` form creates GitHub issues; any other form is ignored.
// Feedback inbox is GitHub issues (alert via GitHub watch) — not Netlify email.
const { formatIssue } = require('./_shared/format-issue');

exports.handler = async (event) => {
  try {
    const { payload } = JSON.parse((event && event.body) || '{}');
    if (!payload || payload.form_name !== 'feedback') {
      return { statusCode: 200, body: 'ignored' };
    }
    const token = process.env.GITHUB_FEEDBACK_TOKEN;
    const repo = process.env.FEEDBACK_REPO;
    if (!token || !repo) {
      console.error('feedback: GITHUB_FEEDBACK_TOKEN or FEEDBACK_REPO not set');
      return { statusCode: 200, body: 'not configured' };
    }
    const issue = formatIssue(payload);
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
    if (!res.ok) console.error('feedback: GitHub responded', res.status, await res.text());
    else console.log('feedback: created issue', (await res.json()).html_url);
  } catch (err) {
    console.error('feedback: failed to create issue', err);
  }
  return { statusCode: 200, body: 'ok' };
};
