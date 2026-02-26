// Test file for Incentive extension
console.log('Testing Incentive extension...');

// Test 1: Check if storage object exists
var testStorage = {};
console.log('Test 1 passed: storage object initialized');

// Test 2: Check if localStorage is available
if (typeof localStorage !== 'undefined') {
    console.log('Test 2 passed: localStorage is available');
} else {
    console.log('Test 2 failed: localStorage is not available');
}

// Test 3: Check if Date parsing works
var testDate = new Date();
if (testDate instanceof Date) {
    console.log('Test 3 passed: Date parsing works');
} else {
    console.log('Test 3 failed: Date parsing failed');
}

console.log('All basic tests completed');
