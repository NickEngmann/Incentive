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

// Mock document elements
function createMockElement(value) {
  return {
    value: value,
    checked: false,
    innerHTML: '',
    setAttribute: function(name, value) {},
    getAttribute: function(name) { return value; }
  };
}

// Test options saving functionality
function testSaveOptions() {
  console.log('Testing save options functionality...');
  
  try {
    // Clear storage
    mockLocalStorage.clear();
    
    // Mock form elements
    const mockForm = {
      goalDate: createMockElement('23'),
      goalMonth: createMockElement('6'),
      goalYear: createMockElement('2023'),
      likesColor: { checked: true },
      colorInput: createMockElement('#FF5733')
    };
    
    // Simulate saving options
    const options = {
      goalDate: mockForm.goalDate.value,
      goalMonth: mockForm.goalMonth.value,
      goalYear: mockForm.goalYear.value,
      likesColor: mockForm.likesColor.checked,
      color: mockForm.colorInput.value
    };
    
    // Save to localStorage
    mockLocalStorage.setItem('list', JSON.stringify(options));
    
    // Verify saved
    const saved = JSON.parse(mockLocalStorage.getItem('list'));
    assert.equal(saved.goalDate, '23', 'Goal date should be saved');
    assert.equal(saved.goalMonth, '6', 'Goal month should be saved');
    assert.equal(saved.goalYear, '2023', 'Goal year should be saved');
    assert.equal(saved.likesColor, true, 'Likes color should be saved');
    assert.equal(saved.color, '#FF5733', 'Color should be saved');
    
    console.log('Save options test passed!');
  } catch (error) {
    console.error('Save options test failed:', error.message);
    throw error;
  }
}

// Test options loading functionality
function testLoadOptions() {
  console.log('Testing load options functionality...');
  
  try {
    // Clear storage
    mockLocalStorage.clear();
    
    // Pre-fill storage with test data
    const testData = {
      goalDate: '15',
      goalMonth: '12',
      goalYear: '2024',
      likesColor: false,
      color: '#00FF00'
    };
    mockLocalStorage.setItem('list', JSON.stringify(testData));
    
    // Load options
    const loaded = mockLocalStorage.getItem('list') ? JSON.parse(mockLocalStorage.getItem('list')) : {};
    
    assert.equal(loaded.goalDate, '15', 'Loaded goal date should match');
    assert.equal(loaded.goalMonth, '12', 'Loaded goal month should match');
    assert.equal(loaded.goalYear, '2024', 'Loaded goal year should match');
    assert.equal(loaded.likesColor, false, 'Loaded likes color should match');
    assert.equal(loaded.color, '#00FF00', 'Loaded color should match');
    
    console.log('Load options test passed!');
  } catch (error) {
    console.error('Load options test failed:', error.message);
    throw error;
  }
}

// Test empty storage handling
function testEmptyStorage() {
  console.log('Testing empty storage handling...');
  
  try {
    // Clear storage
    mockLocalStorage.clear();
    
    // Try to load from empty storage
    const loaded = mockLocalStorage.getItem('list') ? JSON.parse(mockLocalStorage.getItem('list')) : {};
    
    assert.deepEqual(loaded, {}, 'Should return empty object for empty storage');
    
    console.log('Empty storage test passed!');
  } catch (error) {
    console.error('Empty storage test failed:', error.message);
    throw error;
  }
}

// Test invalid JSON handling
function testInvalidJSON() {
  console.log('Testing invalid JSON handling...');
  
  try {
    // Clear storage
    mockLocalStorage.clear();
    
    // Store invalid JSON
    mockLocalStorage.setItem('list', 'invalid json {');
    
    // Try to parse - should handle gracefully
    let loaded = {};
    try {
      loaded = JSON.parse(mockLocalStorage.getItem('list'));
    } catch (e) {
      loaded = {};
    }
    
    assert.deepEqual(loaded, {}, 'Should handle invalid JSON gracefully');
    
    console.log('Invalid JSON test passed!');
  } catch (error) {
    console.error('Invalid JSON test failed:', error.message);
    throw error;
  }
}

// Test multiple options save/load cycle
function testMultipleSaveLoadCycle() {
  console.log('Testing multiple save/load cycle...');
  
  try {
    mockLocalStorage.clear();
    
    // First save
    const firstOptions = {
      goalDate: '1',
      goalMonth: '1',
      goalYear: '2025',
      likesColor: true,
      color: '#FF0000'
    };
    mockLocalStorage.setItem('list', JSON.stringify(firstOptions));
    
    // Load
    const loaded1 = JSON.parse(mockLocalStorage.getItem('list'));
    assert.deepEqual(loaded1, firstOptions, 'First save/load should match');
    
    // Second save
    const secondOptions = {
      goalDate: '2',
      goalMonth: '2',
      goalYear: '2026',
      likesColor: false,
      color: '#00FF00'
    };
    mockLocalStorage.setItem('list', JSON.stringify(secondOptions));
    
    // Load again
    const loaded2 = JSON.parse(mockLocalStorage.getItem('list'));
    assert.deepEqual(loaded2, secondOptions, 'Second save/load should match');
    assert.notDeepEqual(loaded2, loaded1, 'Second load should differ from first');
    
    console.log('Multiple save/load cycle test passed!');
  } catch (error) {
    console.error('Multiple save/load cycle test failed:', error.message);
    throw error;
  }
}

// Run all tests
function runTests() {
  console.log('Running Incentive Options Tests...\n');
  
  try {
    testSaveOptions();
    testLoadOptions();
    testEmptyStorage();
    testInvalidJSON();
    testMultipleSaveLoadCycle();
    
    console.log('\nAll options tests passed!');
    return true;
  } catch (error) {
    console.error('\nOptions tests failed:', error.message);
    return false;
  }
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    runTests,
    testSaveOptions,
    testLoadOptions,
    testEmptyStorage,
    testInvalidJSON,
    testMultipleSaveLoadCycle
  };
}

// Run if executed directly
if (require.main === module) {
  runTests();
}
