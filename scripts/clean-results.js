import fs from 'fs-extra';
import path from 'path';
import { logger } from '../src/utils/logger.js'; // Reuse your logger!

const resultsDir = path.resolve(process.cwd(), 'reports/allure-results');

async function clean() {
    try {
        if (fs.existsSync(resultsDir)) {
            logger.info(`🧹 Cleaning Allure Results: ${resultsDir}`);
            await fs.emptyDir(resultsDir); // Removes files but keeps the folder
        } else {
            logger.info(`✨ Allure Results folder is new. Created: ${resultsDir}`);
            await fs.ensureDir(resultsDir);
        }
    } catch (error) {
        console.error('Error cleaning reports:', error);
    }
}

clean();