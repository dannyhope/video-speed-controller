'use strict';
// Turns a Netlify `feedback` submission into a GitHub issue for Video Speed Controller.
// Pattern from UXDB / Watchdog; diagnostics optional and off by default.

const clean = (v) => (v == null ? '' : String(v)).trim();
const cell = (v) => clean(v).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ') || '–';
const MAX_MESSAGE = 20000;
const MAX_DIAGNOSTICS = 15000;

function formatBST(date) {
  const d = new Date(date || Date.now());
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  }).format(d);
}

function formatIssue(payload) {
  const data = (payload && payload.data) || {};
  let message = clean(data.message) || '(no message)';
  if (message.length > MAX_MESSAGE) {
    message = message.slice(0, MAX_MESSAGE) + '\n\n_(truncated)_';
  }
  const oneLine = message.replace(/\s+/g, ' ');
  const prefix = 'Video Speed Controller feedback';
  const title = prefix + ': ' + (oneLine.length > 60 ? oneLine.slice(0, 60) + '…' : oneLine);

  const includeDiagnostics = clean(data['include-diagnostics']).toLowerCase() === 'yes';
  let diagnostics = clean(data.diagnostics);
  if (diagnostics.length > MAX_DIAGNOSTICS) {
    diagnostics = diagnostics.slice(0, MAX_DIAGNOSTICS) + '\n\n_(truncated)_';
  }

  const labels = ['feedback'];
  if (includeDiagnostics && diagnostics) labels.push('has-diagnostics');

  let body = message + '\n\n' +
    '| | |\n|---|---|\n' +
    `| App version | ${cell(data['app-version'])} |\n` +
    `| Browser / OS | ${cell(data['browser-os'])} |\n` +
    `| Wants a reply | ${clean(data['wants-reply']).toLowerCase() === 'yes' ? 'yes' : 'no'} |\n` +
    `| Reply email | ${cell(data.email)} |\n` +
    `| Source | ${cell(data.source) === '–' ? 'web' : cell(data.source)} |\n` +
    `| Submitted | ${formatBST(payload && payload.created_at)} |\n`;

  if (includeDiagnostics && diagnostics) {
    body += '\n### Diagnostics\n\n```\n' + diagnostics + '\n```\n';
  }

  return { title, body, labels };
}

module.exports = { formatIssue, formatBST };
