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

  // Check if it's a JSON-wrapped string
  if (content.trim().startsWith('{') && content.includes('"content":')) {
    try {
      // Find the start of the JSON object in case there's garbage
      const startIndex = content.indexOf('{');
      const endIndex = content.lastIndexOf('}');
      if (startIndex !== -1 && endIndex !== -1) {
        const jsonStr = content.substring(startIndex, endIndex + 1);
        const json = JSON.parse(jsonStr);
        if (json.content) {
          content = json.content;
        }
      }
    } catch (e) {
      console.error(`Failed to parse JSON in ${file}: ${e.message}`);
    }
  }

  // Restore escaped characters
  // We replace literal \n and \"
  content = content.replace(/\\n/g, '\n').replace(/\\"/g, '"');

  fs.writeFileSync(fullPath, content);
  console.log(`Restored: ${file}`);
});
