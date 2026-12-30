import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Analyzes Allure result JSONs to detect flaky (retried-and-passed) scenarios
 * and rank the slowest / most unstable tests.
 */
export function analyzeFlakiness(resultsDir, outputJsonPath = null) {
  const byScenario = new Map();

  if (fs.existsSync(resultsDir)) {
    const files = fs.readdirSync(resultsDir).filter((f) => f.endsWith('-result.json'));
    for (const file of files) {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(resultsDir, file), 'utf-8'));
        const key = data.historyId || data.fullName || data.name || file;
        if (!byScenario.has(key)) {
          byScenario.set(key, { name: data.name || key, attempts: [] });
        }
        const durationMs =
          typeof data.stop === 'number' && typeof data.start === 'number'
            ? Math.max(0, data.stop - data.start)
            : 0;
        byScenario.get(key).attempts.push({
          status: (data.status || 'unknown').toLowerCase(),
          durationMs,
        });
      } catch {
        // Ignore unreadable partial JSON
      }
    }
  }

  const flaky = [];
  const consistentFailures = [];
  let stablePasses = 0;

  for (const entry of byScenario.values()) {
    const statuses = entry.attempts.map((a) => a.status);
    const hasPass = statuses.includes('passed');
    const hasFail = statuses.includes('failed') || statuses.includes('broken');
    const avgMs = Math.round(entry.attempts.reduce((s, a) => s + a.durationMs, 0) / Math.max(1, entry.attempts.length));

    if (hasPass && hasFail) {
      flaky.push({ name: entry.name, attempts: entry.attempts.length, statuses, avgDurationMs: avgMs });
    } else if (hasFail) {
      consistentFailures.push({ name: entry.name, attempts: entry.attempts.length, avgDurationMs: avgMs });
    } else if (hasPass) {
      stablePasses += 1;
    }
  }

  const uniqueTotal = byScenario.size;
  const flakinessRatePct = uniqueTotal > 0 ? Math.round((flaky.length / uniqueTotal) * 100) : 0;

  const report = {
    generatedAt: new Date().toISOString(),
    uniqueScenarios: uniqueTotal,
    stablePasses,
    flakyCount: flaky.length,
    consistentFailureCount: consistentFailures.length,
    flakinessRatePct,
    flakyScenarios: flaky,
    consistentFailures,
  };

  const lines = [
    '## Flaky Test & Retry Analysis',
    '',
    `- **Unique Scenarios:** ${uniqueTotal}`,
    `- **Stable Passes:** ${stablePasses}`,
    `- **Flaky (Passed on Retry):** ${flaky.length} (${flakinessRatePct}%)`,
    `- **Consistent Failures:** ${consistentFailures.length}`,
  ];
  if (flaky.length > 0) {
    lines.push('', '### Flaky Scenarios Detected', '');
    for (const f of flaky) {
      lines.push(`- **${f.name}** — ${f.attempts} attempts (${f.statuses.join(' → ')})`);
    }
  }
  const markdown = lines.join('\n') + '\n';

  if (outputJsonPath) {
    fs.mkdirSync(path.dirname(outputJsonPath), { recursive: true });
    fs.writeFileSync(outputJsonPath, JSON.stringify(report, null, 2), 'utf-8');
  }

  return { report, markdown };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const rootDir = path.resolve(__dirname, '..');
  const resultsDir = path.join(rootDir, 'reports', 'allure-results');
  const outJson = path.join(rootDir, 'reports', 'flaky-report.json');
  const { markdown } = analyzeFlakiness(resultsDir, outJson);
  console.log(markdown);
}
