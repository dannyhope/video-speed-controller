/**
 * @jest-environment node
 *
 * Scenario: submission-created only files issues for the feedback form
 * Given Netlify posts a form submission event
 * When the handler runs
 * Then only `feedback` becomes a GitHub issue in FEEDBACK_REPO
 */
'use strict';

const { handler } = require('../../../netlify/functions/submission-created');

const sample = {
  form_name: 'feedback',
  created_at: '2026-12-01T12:00:00Z',
  data: {
    message: 'Controls flicker on hover',
    'app-version': '1.0',
    source: 'web',
  },
};

describe('feedback submission-created handler', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    delete process.env.GITHUB_FEEDBACK_TOKEN;
    delete process.env.FEEDBACK_REPO;
  });

  test('ignores other forms without calling GitHub', async () => {
    process.env.GITHUB_FEEDBACK_TOKEN = 't';
    process.env.FEEDBACK_REPO = 'dannyhope/video-speed-controller';
    let called = false;
    global.fetch = async () => {
      called = true;
    };

    const result = await handler({
      body: JSON.stringify({ payload: { form_name: 'newsletter', data: {} } }),
    });

    expect(result.statusCode).toBe(200);
    expect(result.body).toBe('ignored');
    expect(called).toBe(false);
  });

  test('returns not configured without calling GitHub when env is missing', async () => {
    let called = false;
    global.fetch = async () => {
      called = true;
    };

    const result = await handler({
      body: JSON.stringify({ payload: sample }),
    });

    expect(result.body).toBe('not configured');
    expect(called).toBe(false);
  });

  test('posts issue to FEEDBACK_REPO with token and feedback label', async () => {
    process.env.GITHUB_FEEDBACK_TOKEN = 'tok';
    process.env.FEEDBACK_REPO = 'dannyhope/video-speed-controller';
    let captured;
    global.fetch = async (url, opts) => {
      captured = { url, opts };
      return { ok: true, json: async () => ({ html_url: 'https://example.test/issue/1' }) };
    };

    const result = await handler({
      body: JSON.stringify({ payload: sample }),
    });

    expect(result.statusCode).toBe(200);
    expect(captured.url).toBe(
      'https://api.github.com/repos/dannyhope/video-speed-controller/issues',
    );
    expect(captured.opts.headers.Authorization).toBe('Bearer tok');
    const body = JSON.parse(captured.opts.body);
    expect(body.labels).toEqual(['feedback']);
    expect(body.title).toMatch(/Controls flicker/);
  });

  test('GitHub errors and bad JSON still return 200', async () => {
    process.env.GITHUB_FEEDBACK_TOKEN = 'tok';
    process.env.FEEDBACK_REPO = 'dannyhope/video-speed-controller';
    global.fetch = async () => ({ ok: false, status: 500, text: async () => 'boom' });

    expect(
      (await handler({ body: JSON.stringify({ payload: sample }) })).statusCode,
    ).toBe(200);
    expect((await handler({ body: '{not json' })).statusCode).toBe(200);
  });
});
