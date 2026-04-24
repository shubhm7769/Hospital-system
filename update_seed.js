const fs = require('fs');

const extraMedicines = [];
for (let i = 1; i <= 49; i++) {
    extraMedicines.push(`  { name: 'Medicine ${101+i} 500mg', generic_name: 'Generic Compound ${i}', manufacturer: 'PharmaCorp', stock: ${Math.floor(Math.random()*400)+50}, price: ${(Math.random()*50 + 5).toFixed(2)}, expiry_date: '2027-12-01' }`);
}

let seedFile = fs.readFileSync('src/seed_medicines.js', 'utf8');
seedFile = seedFile.replace(
    "  { name: 'Empagliflozin 10mg', generic_name: 'Empagliflozin', manufacturer: 'Boehringer', stock: 140, price: 45.00, expiry_date: '2026-05-05' }\n];",
    "  { name: 'Empagliflozin 10mg', generic_name: 'Empagliflozin', manufacturer: 'Boehringer', stock: 140, price: 45.00, expiry_date: '2026-05-05' },\n" + extraMedicines.join(",\n") + "\n];"
);

fs.writeFileSync('src/seed_medicines.js', seedFile);
console.log('Appended 49 medicines to seed_medicines.js');
