import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import { logger } from '../src/utils/logger.js';

// Fix for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Define Paths relative to root
const rootDir = path.resolve(__dirname, '..');
const resultsDir = path.join(rootDir, 'reports/allure-results');
const baseReportDir = path.join(rootDir, 'reports/allure-report');

// 2. Generate Timestamp (YYYY-MM-DD_HH-mm-ss)
const now = new Date();
const timestamp = now.toISOString().replace(/T/, '_').replace(/\..+/, '').replace(/:/g, '-');

// 3. Define the specific destination for THIS run (e.g., reports/allure-report/Run_2025-12-05...)
const runReportDir = path.join(baseReportDir, `Run_${timestamp}`);

async function generate() {
    try {
        logger.info(`📊 Generating Single-File Report into: ${runReportDir}`);

        // --------------------------------------------------------------------------------
        // COMMAND CHANGE: 
        // 1. Removed '--clean' (so we don't delete previous history)
        // 2. Output directly to the timestamped folder ('-o runReportDir')
        // --------------------------------------------------------------------------------
        try {
            execSync(`npx allure generate "${resultsDir}" --single-file -o "${runReportDir}"`, { stdio: 'inherit' });
            
            logger.info(`✅ Report successfully generated!`);
            logger.info(`👉 File location: ${path.join(runReportDir, 'index.html')}`);
            
        } catch (e) {
            logger.error('⚠️ Allure command failed.');
            throw e;
        }

    } catch (error) {
        console.error('❌ Failed to generate report:', error.message);
    }
}

generate();