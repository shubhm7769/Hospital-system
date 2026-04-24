const { LabTest } = require('./models');
const sequelize = require('./config/database');

const labTestsData = [
  // Hematology
  { name: 'Complete Blood Count (CBC)', category: 'Hematology', description: 'Evaluates overall health and detects disorders such as anemia, infection and leukemia.', unit: 'Mixed', normal_range: 'Variable', price: 350.00 },
  { name: 'Erythrocyte Sedimentation Rate (ESR)', category: 'Hematology', description: 'Measures how quickly red blood cells settle at the bottom of a test tube.', unit: 'mm/hr', normal_range: '0 - 22', price: 150.00 },
  { name: 'Blood Grouping & Rh Type', category: 'Hematology', description: 'Determines ABO and Rh blood group.', unit: 'N/A', normal_range: 'N/A', price: 200.00 },
  { name: 'Prothrombin Time (PT/INR)', category: 'Hematology', description: 'Measures how long it takes for blood to clot.', unit: 'Seconds', normal_range: '11 - 13.5s', price: 500.00 },
  
  // Biochemistry
  { name: 'Lipid Profile', category: 'Biochemistry', description: 'Includes Cholesterol, LDL, HDL, and Triglycerides.', unit: 'mg/dL', normal_range: 'Variable', price: 850.00 },
  { name: 'Liver Function Test (LFT)', category: 'Biochemistry', description: 'Measures proteins, liver enzymes, and bilirubin in your blood.', unit: 'Variable', normal_range: 'Variable', price: 750.00 },
  { name: 'Kidney Function Test (KFT)', category: 'Biochemistry', description: 'Measures Urea, Creatinine, and Uric Acid.', unit: 'Variable', normal_range: 'Variable', price: 750.00 },
  { name: 'HBA1C (Glycated Hemoglobin)', category: 'Biochemistry', description: 'Measures average blood sugar levels over the past 3 months.', unit: '%', normal_range: '4.0 - 5.6%', price: 600.00 },
  { name: 'Blood Sugar (Fasting)', category: 'Biochemistry', description: 'Measures glucose level after overnight fasting.', unit: 'mg/dL', normal_range: '70 - 100', price: 100.00 },
  { name: 'Blood Sugar (Post Prandial)', category: 'Biochemistry', description: 'Measures glucose level 2 hours after a meal.', unit: 'mg/dL', normal_range: '70 - 140', price: 120.00 },
  
  // Immunology
  { name: 'C-Reactive Protein (CRP)', category: 'Immunology', description: 'Measures protein made by the liver in response to inflammation.', unit: 'mg/L', normal_range: '< 10', price: 450.00 },
  { name: 'RA Factor (Qualitative)', category: 'Immunology', description: 'Tests for Rheumatoid Arthritis.', unit: 'IU/mL', normal_range: '< 14', price: 550.00 },
  { name: 'Dengue NS1 Antigen', category: 'Immunology', description: 'Early detection of Dengue virus.', unit: 'N/A', normal_range: 'Negative', price: 950.00 },
  
  // Hormones
  { name: 'Thyroid Profile (T3, T4, TSH)', category: 'Hormones', description: 'Evaluates thyroid gland function.', unit: 'Variable', normal_range: 'Variable', price: 550.00 },
  { name: 'Vitamin B12', category: 'Others', description: 'Measures the amount of vitamin B12 in the blood.', unit: 'pg/mL', normal_range: '200 - 900', price: 1200.00 },
  { name: 'Vitamin D (25-OH)', category: 'Others', description: 'Measures level of Vitamin D.', unit: 'ng/mL', normal_range: '30 - 100', price: 1500.00 },
  
  // Radiology
  { name: 'X-Ray Chest PA View', category: 'Radiology', description: 'Imaging of the lungs, heart, and chest cavity.', unit: 'N/A', normal_range: 'N/A', price: 500.00 },
  { name: 'Ultrasound Whole Abdomen', category: 'Radiology', description: 'Imaging of internal organs in the abdomen.', unit: 'N/A', normal_range: 'N/A', price: 1200.00 },
  { name: 'ECG (12 Lead)', category: 'Others', description: 'Recording of the electrical activity of the heart.', unit: 'N/A', normal_range: 'N/A', price: 400.00 },
  
  // Clinical Pathology
  { name: 'Urine Routine & Microscopy', category: 'Clinical Pathology', description: 'Physical, chemical, and microscopic examination of urine.', unit: 'Variable', normal_range: 'N/A', price: 200.00 }
];

async function seedLabTests() {
    try {
        await sequelize.authenticate();
        console.log('Connected to DB...');

        let addedCount = 0;
        for (const t of labTestsData) {
            const [test, created] = await LabTest.findOrCreate({
                where: { name: t.name },
                defaults: t
            });
            if(created) addedCount++;
        }

        console.log(`✅ Successfully seeded ${addedCount} new diagnostic tests.`);
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding failed:', err);
        process.exit(1);
    }
}

seedLabTests();
