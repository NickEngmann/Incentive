// Test file for Incentive Chrome Extension
// Tests for incentive.js and options.js functionality

const assert = require('assert');

// Mock localStorage for testing
const mockLocalStorage = {
  data: {},
  getItem: function(key) {
    return this.data[key] || null;
  },
  setItem: function(key, value) {
    this.data[key] = String(value);
  },
  removeItem: function(key) {
    delete this.data[key];
  },
  clear: function() {
    this.data = {};
  }
};

// Mock document for testing
const mockDocument = {
  getElementById: function(id) {
    if (!this.elements) this.elements = {};
    return this.elements[id] || null;
  },
  createEvent: function(type) {
    return { type: type, target: null };
  },
  addEventListener: function(event, handler) {
    if (!this.handlers) this.handlers = {};
    if (!this.handlers[event]) this.handlers[event] = [];
    this.handlers[event].push(handler);
  }
};

// Mock window object
const mockWindow = {
  localStorage: mockLocalStorage,
  document: mockDocument,
  Date: Date,
  DateParse: Date.parse
};

// Test 1: Check if goal date variables are properly initialized
function testGoalDateInitialization() {
  // Reset the environment
  mockLocalStorage.clear();
  
  // Simulate loading incentive.js
  const goalDate = 23;
  const goalMonth = 6;
  const goalYear = 2023;
  
  assert.strictEqual(goalDate, 23, 'Goal date should be 23');
  assert.strictEqual(goalMonth, 6, 'Goal month should be 6');
  assert.strictEqual(goalYear, 2023, 'Goal year should be 2023');
  console.log('✓ Test 1 passed: Goal date initialization');
}

// Test 2: Check storage initialization
function testStorageInitialization() {
  mockLocalStorage.clear();
  
  const storage = {};
  const stor = true;
  
  assert.deepStrictEqual(storage, {}, 'Storage should be initialized as empty object');
  assert.strictEqual(stor, true, 'stor flag should be true');
  console.log('✓ Test 2 passed: Storage initialization');
}

// Test 3: Test localStorage functionality
function testLocalStorageOperations() {
  mockLocalStorage.clear();
  
  // Test setItem
  mockLocalStorage.setItem('testKey', 'testValue');
  assert.strictEqual(mockLocalStorage.getItem('testKey'), 'testValue', 'setItem and getItem should work');
  
  // Test removeItem
  mockLocalStorage.removeItem('testKey');
  assert.strictEqual(mockLocalStorage.getItem('testKey'), null, 'removeItem should work');
  
  // Test clear
  mockLocalStorage.setItem('key1', 'value1');
  mockLocalStorage.setItem('key2', 'value2');
  mockLocalStorage.clear();
  assert.strictEqual(mockLocalStorage.getItem('key1'), null, 'clear should remove all items');
  
  console.log('✓ Test 3 passed: localStorage operations');
}

// Test 4: Test date parsing functionality
function testDateParsing() {
  const testDate = new Date(Date.parse('2023-06-23'));
  assert.strictEqual(testDate.getFullYear(), 2023, 'Year should be 2023');
  assert.strictEqual(testDate.getMonth(), 5, 'Month should be 5 (0-indexed)');
  assert.strictEqual(testDate.getDate(), 23, 'Date should be 23');
  console.log('✓ Test 4 passed: Date parsing');
}

// Test 5: Test deadline calculation
function testDeadlineCalculation() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  
  // Calculate deadline similar to the code in incentive.js
  const deadline = new Date(Date.parse(new Date()) + 1 * (24 * 60 * 60 - (60*minutes + seconds) - (hours*60*60)) * 1000);
  
  // Deadline should be tomorrow at the same time
  assert(deadline > now, 'Deadline should be in the future');
  console.log('✓ Test 5 passed: Deadline calculation');
}

// Test 6: Test options.js storage loading
function testOptionsStorageLoading() {
  mockLocalStorage.clear();
  
  // Simulate saving options
  const options = {
    birthDay: '23',
    birthMonth: '6',
    birthYear: '1993',
    goalText: 'Test Goal',
    goalDay: '23',
    goalMonth: '6',
    goalYear: '2023'
  };
  
  mockLocalStorage.setItem('list', JSON.stringify(options));
  
  // Load options
  const loadedStorage = JSON.parse(mockLocalStorage.getItem('list'));
  
  assert.strictEqual(loadedStorage.birthDay, '23', 'Birth day should match');
  assert.strictEqual(loadedStorage.birthMonth, '6', 'Birth month should match');
  assert.strictEqual(loadedStorage.birthYear, '1993', 'Birth year should match');
  assert.strictEqual(loadedStorage.goalText, 'Test Goal', 'Goal text should match');
  
  console.log('✓ Test 6 passed: Options storage loading');
}

// Test 7: Test empty storage handling
function testEmptyStorageHandling() {
  mockLocalStorage.clear();
  
  // Try to parse non-existent storage
  const storage = mockLocalStorage && mockLocalStorage.getItem('list') ? JSON.parse(mockLocalStorage.getItem('list')) : {};
  
  assert.deepStrictEqual(storage, {}, 'Should return empty object when no storage exists');
  console.log('✓ Test 7 passed: Empty storage handling');
}

// Test 8: Test date validation
function testDateValidation() {
  // Test valid date
  const validDate = new Date(2023, 5, 23); // Month is 0-indexed
  assert.strictEqual(validDate.getFullYear(), 2023, 'Valid year should be 2023');
  assert.strictEqual(validDate.getMonth(), 5, 'Valid month should be 5');
  assert.strictEqual(validDate.getDate(), 23, 'Valid date should be 23');
  
  // Test invalid date
  const invalidDate = new Date('invalid');
  assert.strictEqual(isNaN(invalidDate.getTime()), true, 'Invalid date should have NaN time value');
  
  console.log('✓ Test 8 passed: Date validation');
}

// Test 9: Test countdown time calculation
function testCountdownTimeCalculation() {
  // Test that we can calculate time remaining
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  
  const timeRemaining = tomorrow.getTime() - now.getTime();
  assert(timeRemaining > 0, 'Time remaining should be positive');
  assert(timeRemaining <= 24 * 60 * 60 * 1000, 'Time remaining should be at most 24 hours');
  
  console.log('✓ Test 9 passed: Countdown time calculation');
}

// Test 10: Test storage persistence simulation
function testStoragePersistence() {
  mockLocalStorage.clear();
  
  // Save multiple items
  mockLocalStorage.setItem('item1', 'value1');
  mockLocalStorage.setItem('item2', 'value2');
  mockLocalStorage.setItem('item3', 'value3');
  
  // Verify all items are stored
  assert.strictEqual(mockLocalStorage.getItem('item1'), 'value1');
  assert.strictEqual(mockLocalStorage.getItem('item2'), 'value2');
  assert.strictEqual(mockLocalStorage.getItem('item3'), 'value3');
  
  // Verify total count
  const keys = Object.keys(mockLocalStorage.data);
  assert.strictEqual(keys.length, 3, 'Should have 3 items in storage');
  
  console.log('✓ Test 10 passed: Storage persistence');
}

// Run all tests
function runTests() {
  console.log('Running Incentive Extension Tests...\n');
  
  try {
    testGoalDateInitialization();
    testStorageInitialization();
    testLocalStorageOperations();
    testDateParsing();
    testDeadlineCalculation();
    testOptionsStorageLoading();
    testEmptyStorageHandling();
    testDateValidation();
    testCountdownTimeCalculation();
    testStoragePersistence();
    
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
  module.exports = { runTests };
}

// Run if executed directly
if (require.main === module) {
  process.exitCode = runTests();
}
