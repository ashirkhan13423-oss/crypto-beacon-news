/**
 * Phase 0 Baseline Audit Script
 * - Word count per article (body text only, excludes nav/footer/sidebar)
 * - Duplicate-paragraph scan (same as check-duplicates.cjs)
 * - Pairwise near-duplicate check using 8-word shingles + Jaccard similarity
 */

const fs = require('fs');
const path = require('path');

const routesDir = path.join(process.cwd(), 'src', 'routes');
const files = fs.readdirSync(routesDir)
  .filter(f => f.endsWith('.tsx') && !f.startsWith('_') && !f.includes('index.tsx') && f !== 'search.tsx')
  .sort();

// Map filename to URL path
function fileToUrl(filename) {
  return '/' + filename
    .replace(/\.tsx$/, '')
    .replace(/\./g, '/');
}

// Extract text from article body (strip JSX tags, exclude nav/footer/sidebar)
function extractBodyText(content) {
  // Try to find the article/main content section
  // Remove imports and component definitions
  let body = content;
  
  // Remove import lines
  body = body.replace(/^import\s+.*$/gm, '');
  
  // Remove export default and function component wrapper
  body = body.replace(/export\s+default\s+function\s+\w+\s*\([^)]*\)\s*\{/g, '');
  
  // Try to find <article> or <main> content
  const articleMatch = body.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  const mainMatch = body.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  
  let textContent = articleMatch ? articleMatch[1] : (mainMatch ? mainMatch[1] : body);
  
  // Remove nav, footer, sidebar, header sections
  textContent = textContent.replace(/<nav[\s\S]*?<\/nav>/gi, '');
  textContent = textContent.replace(/<footer[\s\S]*?<\/footer>/gi, '');
  textContent = textContent.replace(/<aside[\s\S]*?<\/aside>/gi, '');
  textContent = textContent.replace(/<header[\s\S]*?<\/header>/gi, '');
  
  // Strip all HTML/JSX tags
  textContent = textContent.replace(/<[^>]+>/g, ' ');
  
  // Remove JSX expressions like {children}, {variable}
  textContent = textContent.replace(/\{[^}]*\}/g, ' ');
  
  // Remove extra whitespace
  textContent = textContent.replace(/\s+/g, ' ').trim();
  
  return textContent;
}

// Extract paragraphs (same logic as check-duplicates.cjs)
function extractParagraphs(content) {
  const pTags = content.match(/<[pP][^>]*>([\s\S]*?)<\/[pP]>/g) || [];
  return pTags.map(p => {
    return p.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  }).filter(text => text.length > 0 && text !== '{children}' && text !== "This article is educational. It isn't financial advice.");
}

// Generate 8-word shingles from text
function generateShingles(text, n = 8) {
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(w => w.length > 0);
  const shingles = new Set();
  for (let i = 0; i <= words.length - n; i++) {
    shingles.add(words.slice(i, i + n).join(' '));
  }
  return shingles;
}

// Jaccard similarity between two sets
function jaccardSimilarity(setA, setB) {
  if (setA.size === 0 && setB.size === 0) return 0;
  let intersection = 0;
  for (const item of setA) {
    if (setB.has(item)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

// === MAIN ===
const results = {
  wordCounts: [],
  duplicateParagraphs: { local: [], global: [] },
  nearDuplicatePairs: [],
  thinContent: []
};

const globalParagraphs = new Map();
const articleShingles = [];

// Collect article-only files (not layout/hub files)
const articleFiles = files.filter(f => {
  // Exclude layout files, hub pages, utility pages  
  const url = fileToUrl(f);
  const parts = url.split('/').filter(p => p);
  // Article files have category/slug pattern or are top-level content pages
  return parts.length >= 2 || ['about', 'author', 'affiliate-disclosure', 'corrections', 'editorial-policy', 'contact', 'disclaimer', 'privacy', 'terms', 'glossary'].includes(parts[0]);
});

for (const file of files) {
  const content = fs.readFileSync(path.join(routesDir, file), 'utf-8');
  const url = fileToUrl(file);
  const bodyText = extractBodyText(content);
  const wordCount = bodyText.split(/\s+/).filter(w => w.length > 0).length;
  
  results.wordCounts.push({ url, file, wordCount });
  
  if (wordCount < 400) {
    results.thinContent.push({ url, file, wordCount });
  }
  
  // Paragraph duplicate check
  const paragraphs = extractParagraphs(content);
  const localParagraphs = new Map();
  
  for (const text of paragraphs) {
    localParagraphs.set(text, (localParagraphs.get(text) || 0) + 1);
    
    const sentenceCount = (text.match(/[.!?]+/g) || []).length;
    if (sentenceCount >= 2) {
      if (!globalParagraphs.has(text)) {
        globalParagraphs.set(text, new Set());
      }
      globalParagraphs.get(text).add(file);
    }
  }
  
  for (const [text, count] of localParagraphs.entries()) {
    if (count > 1) {
      results.duplicateParagraphs.local.push({ file: `src/routes/${file}`, text, count });
    }
  }
  
  // Shingles for pairwise comparison (only for article-like files with content)
  const shingles = generateShingles(bodyText);
  if (shingles.size > 0) {
    articleShingles.push({ url, file, shingles, wordCount });
  }
}

// Global duplicate paragraphs
for (const [text, fileSet] of globalParagraphs.entries()) {
  if (fileSet.size > 1) {
    results.duplicateParagraphs.global.push({
      files: Array.from(fileSet).map(f => `src/routes/${f}`),
      urls: Array.from(fileSet).map(f => fileToUrl(f)),
      text: text.substring(0, 200) + (text.length > 200 ? '...' : '')
    });
  }
}

// Pairwise near-duplicate check
for (let i = 0; i < articleShingles.length; i++) {
  for (let j = i + 1; j < articleShingles.length; j++) {
    const similarity = jaccardSimilarity(articleShingles[i].shingles, articleShingles[j].shingles);
    if (similarity > 0.3) { // report anything above 0.3 for context, flag above 0.5
      results.nearDuplicatePairs.push({
        url1: articleShingles[i].url,
        url2: articleShingles[j].url,
        similarity: Math.round(similarity * 1000) / 1000,
        flagged: similarity > 0.5
      });
    }
  }
}

// Sort results
results.wordCounts.sort((a, b) => a.wordCount - b.wordCount);
results.nearDuplicatePairs.sort((a, b) => b.similarity - a.similarity);

// Output as JSON
console.log(JSON.stringify(results, null, 2));

