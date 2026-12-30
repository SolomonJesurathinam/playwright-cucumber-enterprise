import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Aggregates Allure result JSON files into a concise JSON + Markdown run summary.
 * Automatically appends to GITHUB_STEP_SUMMARY when executed inside GitHub Actions.
 */
export function buildRunSummary(resultsDir, outputJsonPath = null) {
  const summary = {
    generatedAt: new Date().toISOString(),
    total: 0,
    passed: 0,
    failed: 0,
    broken: 0,
    skipped: 0,
    passRate: 0,
    totalDurationMs: 0,
    failures: [],
  };

  if (fs.existsSync(resultsDir)) {
    const files = fs.readdirSync(resultsDir).filter((f) => f.endsWith('-result.json'));
    for (const file of files) {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(resultsDir, file), 'utf-8'));
        const status = (data.status || 'unknown').toLowerCase();
        summary.total += 1;
        if (status === 'passed') summary.passed += 1;
        else if (status === 'failed') summary.failed += 1;
        else if (status === 'broken') summary.broken += 1;
        else if (status === 'skipped') summary.skipped += 1;

        const duration =
          typeof data.stop === 'number' && typeof data.start === 'number'
            ? Math.max(0, data.stop - data.start)
            : 0;
        summary.totalDurationMs += duration;

        if (status === 'failed' || status === 'broken') {
          summary.failures.push({
            name: data.name || file,
            status,
            message: data.statusDetails?.message || 'No failure message captured',
            durationMs: duration,
          });
        }
      } catch {
        // Ignore malformed partial result JSONs
      }
    }
  }

  summary.passRate = summary.total > 0 ? Math.round((summary.passed / summary.total) * 100) : 0;

  const lines = [
    '## Playwright + Cucumber BDD Run Summary',
    '',
    '| Metric | Value |',
    '| --- | --- |',
    `| Total Scenarios | **${summary.total}** |`,
    `| Passed | ${summary.passed} |`,
    `| Failed | ${summary.failed} |`,
    `| Broken | ${summary.broken} |`,
    `| Skipped | ${summary.skipped} |`,
    `| Pass Rate | **${summary.passRate}%** |`,
    `| Total Duration | ${(summary.totalDurationMs / 1000).toFixed(2)}s |`,
  ];

  if (summary.failures.length > 0) {
    lines.push('', '### Failed Scenarios', '');
    for (const f of summary.failures) {
      lines.push(`- **${f.name}** (${f.status}): ${String(f.message).split('\n')[0]}`);
    }
  }

  const markdown = lines.join('\n') + '\n';

  if (outputJsonPath) {
    fs.mkdirSync(path.dirname(outputJsonPath), { recursive: true });
    fs.writeFileSync(outputJsonPath, JSON.stringify(summary, null, 2), 'utf-8');
  }

  return { summary, markdown };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const rootDir = path.resolve(__dirname, '..');
  const resultsDir = path.join(rootDir, 'reports', 'allure-results');
  const summaryJson = path.join(rootDir, 'reports', 'run-summary.json');
  const { markdown } = buildRunSummary(resultsDir, summaryJson);
  console.log(markdown);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown, 'utf-8');
  }
}
