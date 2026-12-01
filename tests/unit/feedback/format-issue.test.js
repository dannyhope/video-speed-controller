/**
 * @jest-environment node
 *
 * Scenario: feedback form submission becomes a labelled GitHub issue
 * Given a visitor sends feedback with optional reply and diagnostics
 * When the formatter runs
 * Then the issue title/body/labels match Video Speed Controller conventions
 */
'use strict';

const { formatIssue } = require('../../../netlify/functions/_shared/format-issue');

describe('feedback formatIssue', () => {
  test('builds title, table, and feedback label from a normal submission', () => {
    const issue = formatIssue({
      created_at: '2026-12-01T15:30:00+00:00',
      data: {
        message: 'Speed reset did not work on YouTube',
        'app-version': '1.0',
        'browser-os': 'Chrome on macOS',
        'wants-reply': 'yes',
        email: 'someone@example.com',
        source: 'extension',
      },
    });

    expect(issue.title).toBe(
      'Video Speed Controller feedback: Speed reset did not work on YouTube',
    );
    expect(issue.labels).toEqual(['feedback']);
    expect(issue.body).toMatch(/^Speed reset did not work on YouTube/);
    expect(issue.body).toMatch(/\| App version \| 1\.0 \|/);
    expect(issue.body).toMatch(/\| Browser \/ OS \| Chrome on macOS \|/);
    expect(issue.body).toMatch(/\| Wants a reply \| yes \|/);
    expect(issue.body).toMatch(/\| Reply email \| someone@example.com \|/);
    expect(issue.body).toMatch(/\| Source \| extension \|/);
    expect(issue.body).not.toMatch(/bot-field/);
    expect(issue.body).not.toMatch(/### Diagnostics/);
  });

  test('truncates long titles and adds has-diagnostics when diagnostics included', () => {
    const long = 'x'.repeat(80);
    const issue = formatIssue({
      data: {
        message: long,
        'include-diagnostics': 'yes',
        diagnostics: 'App version: 1.0\nBrowser / OS: Firefox',
        source: 'web',
      },
    });

    expect(issue.title).toBe(
      'Video Speed Controller feedback: ' + long.slice(0, 60) + '…',
    );
    expect(issue.labels).toEqual(['feedback', 'has-diagnostics']);
    expect(issue.body).toMatch(/### Diagnostics/);
    expect(issue.body).toMatch(/App version: 1\.0/);
  });

  test('treats only yes as wants-reply and escapes pipes in cells', () => {
    expect(
      formatIssue({ data: { message: 'hi', 'wants-reply': 'YES' } }).body,
    ).toMatch(/\| Wants a reply \| yes \|/);
    expect(
      formatIssue({ data: { message: 'hi', 'wants-reply': 'maybe' } }).body,
    ).toMatch(/\| Wants a reply \| no \|/);
    expect(
      formatIssue({ data: { message: 'hi', email: 'a|b\nc' } }).body,
    ).toMatch(/\| Reply email \| a\\\|b c \|/);
  });

  test('empty and very long messages stay safe', () => {
    expect(formatIssue({}).title).toBe(
      'Video Speed Controller feedback: (no message)',
    );
    const issue = formatIssue({ data: { message: 'y'.repeat(30000) } });
    expect(issue.body.length).toBeLessThan(21000);
    expect(issue.body).toMatch(/_\(truncated\)_/);
  });
});
