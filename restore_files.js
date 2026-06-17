const fs = require('fs');
const path = require('path');

const corruptedFiles = [
  'src/pages/Admin.tsx',
  'src/pages/Home.tsx',
  'src/pages/JobDetail.tsx',
  'src/pages/MissionPulsePage.tsx',
  'src/demoData.ts',
  'src/components/UnifiedPremiumCard.tsx',
  'src/components/Layout.tsx',
  'src/components/SwipeJobCard.tsx',
  'src/components/MissionPulse.tsx',
  'src/components/FilterBar.tsx',
  'src/components/DailyGoalTracker.tsx',
  'src/components/ContentExplorer.tsx',
  'src/components/JobDetailTemplate.tsx'
];

corruptedFiles.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (!fs.existsSync(fullPath)) {
    console.warn(`File not found: ${file}`);
    return;
  }

  let content = fs.readFileSync(fullPath, 'utf8');

  // Check if it's a JSON-wrapped string (common symptom)
  if (content.trim().startsWith('{') && content.includes('"content":')) {
    try {
      const json = JSON.parse(content);
      if (json.content) {
        content = json.content;
      }
    } catch (e) {
      console.error(`Failed to parse JSON in ${file}`);
    }
  }

  // Restore escaped characters
  // We need to be careful not to replace legitimate string escapes in code.
  // But here, the entire file is often escaped.
  
  // A safer way if it's not JSON:
  // If we see literal \n strings that are not part of a coding string, we replace them.
  // Actually, since these are RECONSTRUCTED files, most literal \n are mistakes.
  
  // Re-fetch logic might be better but let's try a targeted replace.
  // The \n and \" are the biggest offenders.
  
  content = content.replace(/\\n/g, '\n').replace(/\\"/g, '"');

  fs.writeFileSync(fullPath, content);
  console.log(`Restored: ${file}`);
});
