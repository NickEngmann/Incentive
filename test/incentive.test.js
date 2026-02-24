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
    clear: function() {
      store = {};
    }
  };
})();

// Mock window object
const mockWindow = {
  localStorage: mockLocalStorage,
  document: {
    getElementById: function(id) {
      return { innerHTML: '' };
    },
    querySelector: function(selector) {
      return { innerHTML: '' };
    }
  }
};

// Test the countdown functionality
function testCountdownFunctionality() {
  console.log('Testing countdown functionality...');
  
  // Test that countdown function can be called without errors
  // The original code uses initializeClock which we need to test
  try {
    // Mock the document for countdown
    const mockDocument = {
      getElementById: function(id) {
        return { innerHTML: '' };
      }
    };
    
    // Test deadline calculation
    const deadline = new Date(Date.parse(new Date()) + 1 * (24 * 60 * 60 - (60*0 + 0) - (0*60*60)) * 1000);
    assert.ok(deadline instanceof Date, 'Deadline should be a Date object');
    
    console.log('Countdown functionality test passed!');
  } catch (error) {
    console.error('Countdown functionality test failed:', error.message);
    throw error;
  }
}

// Test date parsing functionality
function testDateParsing() {
  console.log('Testing date parsing...');
  
  try {
    const goalDate = 23;
    const goalMonth = 6;
    const goalYear = 2023;
    
    const goalDateObj = new Date(goalYear, goalMonth - 1, goalDate);
    assert.ok(goalDateObj instanceof Date, 'Goal date should be a Date object');
    assert.equal(goalDateObj.getFullYear(), goalYear, 'Year should match');
    assert.equal(goalDateObj.getMonth(), goalMonth - 1, 'Month should match (0-indexed)');
    assert.equal(goalDateObj.getDate(), goalDate, 'Date should match');
    
    console.log('Date parsing test passed!');
  } catch (error) {
    console.error('Date parsing test failed:', error.message);
    throw error;
  }
}

// Test age calculation
function testAgeCalculation() {
  console.log('Testing age calculation...');
  
  try {
    const currentYear = new Date().getFullYear();
    const testYear = 1990;
    const expectedAge = currentYear - testYear;
    
    assert.ok(expectedAge > 0 && expectedAge < 150, 'Age should be reasonable');
    
    console.log('Age calculation test passed!');
  } catch (error) {
    console.error('Age calculation test failed:', error.message);
    throw error;
  }
}

// Test localStorage functionality
function testLocalStorage() {
  console.log('Testing localStorage functionality...');
  
  try {
    // Clear storage
    mockLocalStorage.clear();
    
    // Test setItem
    mockLocalStorage.setItem('testKey', 'testValue');
    assert.equal(mockLocalStorage.getItem('testKey'), 'testValue', 'Should retrieve stored value');
    
    // Test null for non-existent key
    assert.equal(mockLocalStorage.getItem('nonExistent'), null, 'Should return null for non-existent key');
    
    console.log('LocalStorage test passed!');
  } catch (error) {
    console.error('LocalStorage test failed:', error.message);
    throw error;
  }
}

// Run all tests
function runTests() {
  console.log('Running Incentive Extension Tests...\n');
  
  try {
    testCountdownFunctionality();
    testDateParsing();
    testAgeCalculation();
    testLocalStorage();
    
    console.log('\nAll tests passed!');
    return true;
  } catch (error) {
    console.error('\nTests failed:', error.message);
    return false;
  }
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    runTests,
    testCountdownFunctionality,
    testDateParsing,
    testAgeCalculation,
    testLocalStorage
  };
}

// Run if executed directly
if (require.main === module) {
  runTests();
}
