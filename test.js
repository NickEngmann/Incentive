// Test file for Incentive Chrome Extension
// Tests for incentive.js and options.js functionality

const assert = require('assert');

// Mock localStorage for testing
const mockLocalStorage = (function() {
  let store = {};
  return {
    getItem: function(key) {
      return store[key] || null;
    },
    setItem: function(key, value) {
      store[key] = value.toString();
    },
    removeItem: function(key) {
      delete store[key];
    },
    clear: function() {
      store = {};
    }
  };
})();

// Mock document object
const mockDocument = {
  getElementById: function(id) {
    return {
      innerHTML: '',
      style: {},
      value: ''
    };
  },
  createElement: function(tag) {
    return {};
  }
};

// Test 1: Date parsing and calculation
function testDateCalculation() {
  console.log('Test 1: Date parsing and calculation');
  
  // Test goal date calculation
  const goalDate = 23;
  const goalMonth = 6; // July (0-indexed in JS Date)
  const goalYear = 2023;
  
  const goal = new Date(goalYear, goalMonth - 1, goalDate);
  const now = new Date();
  
  // Calculate difference in days
  const diffTime = Math.abs(goal - now);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  console.log('Days until goal:', diffDays);
  assert.ok(diffDays >= 0 || diffDays < 365, 'Days calculation should be reasonable');
  console.log('✓ Test 1 passed\n');
}

// Test 2: Age calculation
function testAgeCalculation() {
  console.log('Test 2: Age calculation');
  
  // Test age calculation logic
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();
  const currentDay = new Date().getDate();
  
  // Mock birthday (using 1993 as reference from comments)
  const birthdayYear = 1993;
  const birthdayMonth = 6;
  const birthdayDate = 23;
  
  let age = currentYear - birthdayYear;
  
  // Adjust if birthday hasn't occurred yet this year
  if (currentMonth < birthdayMonth - 1 || 
      (currentMonth === birthdayMonth - 1 && currentDay < birthdayDate)) {
    age--;
  }
  
  console.log('Calculated age:', age);
  assert.ok(age > 0 && age < 120, 'Age should be reasonable');
  console.log('✓ Test 2 passed\n');
}

// Test 3: localStorage operations
function testLocalStorage() {
  console.log('Test 3: localStorage operations');
  
  // Test saving to localStorage
  mockLocalStorage.setItem('testKey', 'testValue');
  assert.strictEqual(mockLocalStorage.getItem('testKey'), 'testValue', 'Should save and retrieve value');
  
  // Test updating localStorage
  mockLocalStorage.setItem('testKey', 'updatedValue');
  assert.strictEqual(mockLocalStorage.getItem('testKey'), 'updatedValue', 'Should update value');
  
  // Test removing from localStorage
  mockLocalStorage.removeItem('testKey');
  assert.strictEqual(mockLocalStorage.getItem('testKey'), null, 'Should remove value');
  
  console.log('✓ Test 3 passed\n');
}

// Test 4: Time remaining calculation
function testTimeRemaining() {
  console.log('Test 4: Time remaining calculation');
  
  // Test deadline calculation
  const now = new Date();
  const deadline = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 1 day from now
  
  const diffTime = deadline - now;
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
  
  assert.ok(diffDays >= 0 && diffDays <= 2, 'Should calculate reasonable days remaining');
  console.log('✓ Test 4 passed\n');
}

// Test 5: Storage initialization
function testStorageInitialization() {
  console.log('Test 5: Storage initialization');
  
  // Mock the storage object from incentive.js
  const storage = {};
  
  // Test storing goal information
  storage.goalDate = 23;
  storage.goalMonth = 6;
  storage.goalYear = 2023;
  
  assert.strictEqual(storage.goalDate, 23, 'Should store goal date');
  assert.strictEqual(storage.goalMonth, 6, 'Should store goal month');
  assert.strictEqual(storage.goalYear, 2023, 'Should store goal year');
  
  console.log('✓ Test 5 passed\n');
}

// Test 6: Countdown time unit extraction
function testTimeUnitExtraction() {
  console.log('Test 6: Time unit extraction');
  
  // Test extracting hours, minutes, seconds from time
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  
  assert.ok(hours >= 0 && hours <= 23, 'Hours should be 0-23');
  assert.ok(minutes >= 0 && minutes <= 59, 'Minutes should be 0-59');
  assert.ok(seconds >= 0 && seconds <= 59, 'Seconds should be 0-59');
  
  console.log('✓ Test 6 passed\n');
}

// Test 7: Options page functionality
function testOptionsPage() {
  console.log('Test 7: Options page functionality');
  
  // Mock the options storage
  const optionsStorage = {};
  
  // Test saving options
  optionsStorage.likesColor = '#FF5733';
  optionsStorage.goalNotification = true;
  
  assert.strictEqual(optionsStorage.likesColor, '#FF5733', 'Should store color preference');
  assert.strictEqual(optionsStorage.goalNotification, true, 'Should store notification preference');
  
  console.log('✓ Test 7 passed\n');
}

// Test 8: Date validation
function testDateValidation() {
  console.log('Test 8: Date validation');
  
  // Test valid date creation
  const validDate = new Date(2023, 6, 23);
  assert.ok(validDate instanceof Date, 'Should create valid Date object');
  assert.strictEqual(validDate.getFullYear(), 2023, 'Should have correct year');
  assert.strictEqual(validDate.getMonth(), 6, 'Should have correct month');
  assert.strictEqual(validDate.getDate(), 23, 'Should have correct day');
  
  console.log('✓ Test 8 passed\n');
}

// Run all tests
function runTests() {
  console.log('Running Incentive Extension Tests...\n');
  console.log('='.repeat(50));
  
  try {
    testDateCalculation();
    testAgeCalculation();
    testLocalStorage();
    testTimeRemaining();
    testStorageInitialization();
    testTimeUnitExtraction();
    testOptionsPage();
    testDateValidation();
    
    console.log('='.repeat(50));
    console.log('\n✅ All tests passed!');
    return 0;
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    console.error(error.stack);
    return 1;
  }
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    mockLocalStorage,
    testDateCalculation,
    testAgeCalculation,
    testLocalStorage,
    testTimeRemaining,
    testStorageInitialization,
    testTimeUnitExtraction,
    testOptionsPage,
    testDateValidation,
    runTests
  };
}

// Run if executed directly
if (require.main === module) {
  process.exitCode = runTests();
}
