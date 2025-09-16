const fs = require('fs');
const path = require('path');

// Get all HTML files in the current directory
const htmlFiles = fs.readdirSync(__dirname).filter(file => file.endsWith('.html'));

htmlFiles.forEach(htmlFile => {
  const htmlContent = fs.readFileSync(path.join(__dirname, htmlFile), 'utf8');
  
  // Extract the page name from filename
  const pageName = path.basename(htmlFile, '.html');
  const functionName = `create${pageName.charAt(0).toUpperCase() + pageName.slice(1)}Page`;
  
  // Extract JavaScript from HTML if it exists
  const scriptMatch = htmlContent.match(/<script>([\s\S]*?)<\/script>/);
  const scriptContent = scriptMatch ? scriptMatch[1].trim() : '';
  
  // Remove script tags from HTML content
  const htmlWithoutScript = htmlContent.replace(/<script>[\s\S]*?<\/script>/g, '');
  
  // Create JavaScript module content
  const jsContent = `// ${pageName.charAt(0).toUpperCase() + pageName.slice(1)} Page
export function ${functionName}() {
  return \`${htmlWithoutScript.replace(/`/g, '\\`').replace(/\${/g, '\\${')}\`;
}

${scriptContent ? `export function initialize${pageName.charAt(0).toUpperCase() + pageName.slice(1)}Page() {
  ${scriptContent.replace(/`/g, '\\`').replace(/\${/g, '\\${')}
}` : ''}

// Utility function to render the page
export function render${pageName.charAt(0).toUpperCase() + pageName.slice(1)}Page() {
  document.body.innerHTML = ${functionName}();
  ${scriptContent ? `initialize${pageName.charAt(0).toUpperCase() + pageName.slice(1)}Page();` : ''}
}`;

  // Write to .js file
  const jsFileName = htmlFile.replace('.html', '.js');
  fs.writeFileSync(path.join(__dirname, jsFileName), jsContent);
  console.log(`Converted ${htmlFile} to ${jsFileName}`);
});

console.log('Conversion complete!');
