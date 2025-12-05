// Define the paths to your support code
require('dotenv').config();

const supportPaths = [
  'src/step-definitions/*.js',
  'src/hooks/*.js',
  'src/hooks/world.js' // Explicitly including world.js to be safe
];

// MAGIC FIX: Add "--import" before EACH file path
// Result: "--import src/step-definitions/*.js --import src/hooks/*.js ..."
const importArgs = supportPaths.map(path => `--import ${path}`).join(' ');

const features = 'src/features/**/*.feature';

const formatOptions = [
  // 1. Console Summary (Stays in terminal)
    '--format summary', 
    
    // 2. Allure (The Fix: Redirects its stream to a dummy file so it doesn't block console)
    '--format allure-cucumberjs/reporter:reports/allure-dummy.txt',
    
    // 3. Keep the config telling Allure where to put the REAL json files
    `--format-options '{"resultsDir": "reports/allure-results"}'`,
    
    // 4. (Optional) Keep HTML report
    '--format html:reports/cucumber-report.html'
].join(' ');

module.exports = {
  // Combine everything: Features + Imports + Formatting
  default: `${features} ${importArgs} ${formatOptions}`
};