import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildRunSummary } from '../scripts/summary-report.js';
import { analyzeFlakiness } from '../scripts/flaky-analyzer.js';

test('aggregates Allure result JSONs into summary metrics and Markdown', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pw-bdd-'));
  try {
    fs.writeFileSync(
      path.join(tmpDir, '1-result.json'),
      JSON.stringify({ name: 'Login succeeds', status: 'passed', start: 1000, stop: 2500 })
    );
    fs.writeFileSync(
      path.join(tmpDir, '2-result.json'),
      JSON.stringify({
        name: 'Checkout declines expired card',
        status: 'failed',
        start: 3000,
        stop: 4200,
        statusDetails: { message: 'Expected error banner to be visible' },
      })
    );
    fs.writeFileSync(
      path.join(tmpDir, '3-result.json'),
      JSON.stringify({ name: 'Guest checkout', status: 'skipped', start: 0, stop: 0 })
    );

    const outJson = path.join(tmpDir, 'summary.json');
    const { summary, markdown } = buildRunSummary(tmpDir, outJson);

    assert.equal(summary.total, 3);
    assert.equal(summary.passed, 1);
    assert.equal(summary.failed, 1);
    assert.equal(summary.skipped, 1);
    assert.equal(summary.passRate, 33);
    assert.equal(summary.totalDurationMs, 2700);
    assert.equal(summary.failures.length, 1);
    assert.ok(markdown.includes('Checkout declines expired card'));
    assert.ok(fs.existsSync(outJson));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('analyzeFlakiness detects scenarios that fail on attempt 1 and pass on retry', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pw-flaky-'));
  try {
    fs.writeFileSync(path.join(tmpDir, 'a1-result.json'), JSON.stringify({ historyId: 'login-1', name: 'Login OTP', status: 'failed', start: 0, stop: 800 }));
    fs.writeFileSync(path.join(tmpDir, 'a2-result.json'), JSON.stringify({ historyId: 'login-1', name: 'Login OTP', status: 'passed', start: 900, stop: 1500 }));
    fs.writeFileSync(path.join(tmpDir, 'b1-result.json'), JSON.stringify({ historyId: 'cart-1', name: 'Add to cart', status: 'passed', start: 0, stop: 500 }));

    const { report, markdown } = analyzeFlakiness(tmpDir);
    assert.equal(report.uniqueScenarios, 2);
    assert.equal(report.stablePasses, 1);
    assert.equal(report.flakyCount, 1);
    assert.equal(report.flakinessRatePct, 50);
    assert.ok(markdown.includes('Login OTP'));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
