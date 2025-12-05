import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { logger } from './logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class DataUtils {

    /**
     * Loads a specific JSON file on demand.
     * @param {string} fileName - The name of the file in test-data/ folder
     */
    static getTestData(fileName) {
        // Build path dynamically
        const dataPath = path.resolve(__dirname, '../../test-data', fileName);
        
        try {
            if (!fs.existsSync(dataPath)) {
                throw new Error(`Data file not found at: ${dataPath}`);
            }
            const data = fs.readFileSync(dataPath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            logger.error(`❌ Failed to load ${fileName}: ${error.message}`);
            throw error;
        }
    }
}