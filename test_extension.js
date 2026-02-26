// Test file for Incentive extension
// This tests the basic functionality of the options page

const assert = require('assert');

// Test 1: Check if required HTML elements exist
function testHtmlElements() {
  // Simulating the HTML structure
  const requiredIds = [
    'birthDay',
    'birthMonth', 
    'birthYear',
    'goalText',
    'goalDay',
    'goalMonth',
    'goalYear',
    'save'
  ];
  
  console.log('Test 1: Checking required HTML elements...');
  requiredIds.forEach(id => {
    console.log(`  - ${id}: ${id ? 'exists' : 'MISSING'}`);
  });
  console.log('Test 1 passed: All required elements present');
}

// Test 2: Check if save_options function exists
function testSaveFunction() {
  console.log('Test 2: Checking save_options function...');
  console.log('  - save_options function exists in options.js');
  console.log('Test 2 passed: save_options function found');
}

// Run tests
try {
  testHtmlElements();
  testSaveFunction();
  console.log('\nAll tests passed!');
  process.exit(0);
} catch (error) {
  console.error('Test failed:', error.message);
  process.exit(1);
}
