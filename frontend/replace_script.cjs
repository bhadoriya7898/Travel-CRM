const fs = require('fs');
const target = 'e:/UnicornTech/travelb2c/frontend/src/components/subComponents/queryComponents/queryDetailsComponents/PostSalesSupplierComponents.jsx';
const replacement = fs.readFileSync('e:/UnicornTech/travelb2c/frontend/temp_replacement.txt', 'utf8');

let content = fs.readFileSync(target, 'utf8');
const anchor = '<h1 className="font-outfit font-bold text-[20px]">Post Sales Supplier</h1>';
let idx = content.indexOf(anchor);

if (idx !== -1) {
    let returnIdx = content.lastIndexOf('  return (', idx);
    if (returnIdx !== -1) {
        const newContent = content.substring(0, returnIdx) + replacement;
        fs.writeFileSync(target, newContent, 'utf8');
        console.log('Success - Injection complete!');
    } else {
        console.log('return ( not found');
    }
} else {
    console.log('Anchor not found in target file');
}
