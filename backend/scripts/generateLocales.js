const fs = require('fs');
const path = require('path');

const localesDir = path.join(__dirname, '../../frontend/src/locales');
const enPath = path.join(localesDir, 'en.json');

// List of all 22 other languages supported
const allLangs = [
    'hi', 'te', 'bn', 'ta', 'mr', 'gu', 'kn', 'ml', 'pa', 'or',
    'as', 'ur', 'sa', 'ks', 'kok', 'mai', 'doi', 'mni', 'sd', 'ne', 'sat', 'bho'
];

try {
    const enContent = JSON.parse(fs.readFileSync(enPath, 'utf8'));

    // Helper to get formatted JSON
    // Recursive merge function to ensure nested keys are preserved (though mostly flat here)
    const mergeKeys = (source, target) => {
        const result = { ...target };
        for (const key in source) {
            if (typeof source[key] === 'object' && source[key] !== null && !Array.isArray(source[key])) {
                result[key] = mergeKeys(source[key], result[key] || {});
            } else if (!Object.prototype.hasOwnProperty.call(target, key)) {
                result[key] = source[key]; // Add missing key with English value
            }
        }
        return result;
    };

    allLangs.forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);
        let currentContent = {};

        if (fs.existsSync(filePath)) {
            try {
                currentContent = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            } catch (e) {
                console.error(`Error parsing ${lang}.json:`, e);
                currentContent = {};
            }
        }

        console.log(`Syncing ${lang}.json...`);
        const updatedContent = mergeKeys(enContent, currentContent);

        fs.writeFileSync(filePath, JSON.stringify(updatedContent, null, 4));
    });

    console.log('All locales synced successfully.');

} catch (err) {
    console.error("Error syncing locales:", err);
}
