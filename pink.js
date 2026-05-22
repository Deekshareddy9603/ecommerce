const fs = require('fs');

const files = fs.readdirSync(__dirname).filter(file => file.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // 1. In style tags replace hardcoded bg colors used for body
    content = content.replace(/background-color:\s*#(f1f5f9|f8fafc|ffffff|f9fafb);/ig, 'background-color: #fdf2f8;');
    
    // 2. Add or replace bg class on body tag
    content = content.replace(/<body([^>]*)>/i, (match, p1) => {
        // Remove existing background tailwind classes from body
        let newClasses = p1.replace(/\bbg-(gray|slate|white|pink)-(50|100|200)\b/g, '').trim();
        newClasses = newClasses.replace(/\bbg-white\b/g, '').trim();
        
        // If it had a class attribute
        if (newClasses.includes('class="')) {
            newClasses = newClasses.replace(/class="/, 'class="bg-pink-50 ');
            return `<body ${newClasses}>`;
        } else {
            // It didn't have a class attribute (e.g. `<body>`)
            return `<body class="bg-pink-50"${newClasses.length > 0 ? ' ' + newClasses : ''}>`;
        }
    });

    if (content !== original) {
        fs.writeFileSync(file, content);
        console.log(`Updated ${file} to pink background.`);
    }
});
