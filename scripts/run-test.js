import { spawnSync } from 'child_process';
import { logger } from '../src/utils/logger.js';

// 1. CLEANUP (Always Run)
logger.info('🧹 Starting Cleanup...');
runCommand('npm', ['run', 'clean']);

// 2. RUN TESTS (Catch Failure)
logger.info('🧪 Starting Tests...');
// Pass all extra arguments (like --parallel or --retry) from CLI to Cucumber
const args = ['cucumber-js', ...process.argv.slice(2)];

// We use npx to run cucumber
const testResult = spawnSync('npx', args, { stdio: 'inherit', shell: true });

// 3. GENERATE REPORT (Always Run, even if tests failed)
logger.info('📊 Generating Report...');
runCommand('npm', ['run', 'report:archive']);
runCommand('npm', ['run', 'report:summary']);

// 4. FINAL DECISION
// If tests failed, we must exit with 1 so Jenkins/GitHub knows it failed
if (testResult.status !== 0) {
    logger.error('❌ Test Suite Failed!');
    process.exit(1);
} else {
    logger.info('✅ Test Suite Passed!');
    process.exit(0);
}

/**
 * Helper to run a command synchronously
 */
function runCommand(command, args) {
    const result = spawnSync(command, args, { stdio: 'inherit', shell: true });
    if (result.status !== 0 && command !== 'npx') {
        // If clean or report fails, we should probably stop or log it
        logger.error(`❌ Command failed: ${command} ${args.join(' ')}`);
    }
}