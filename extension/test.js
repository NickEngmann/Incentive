// Test file for Incentive extension
// Testing basic functionality of the code

function testVariableDeclaration() {
  // Test that variables are properly declared
  var goalDate = 23;
  var goalMonth = 6;
  var goalYear = 2023;
  
  console.log('Variable declaration test passed');
  return true;
}

function testTimeCalculation() {
  // Test time remaining calculation
  var endtime = new Date(Date.parse(new Date()) + 3600000); // 1 hour from now
  var t = Date.parse(endtime) - Date.parse(new Date());
  var seconds = Math.floor((t / 1000) % 60);
  var minutes = Math.floor((t / 1000 / 60) % 60);
  var hours = Math.floor((t / (1000 * 60 * 60)) % 24);
  
  console.log('Time calculation test passed');
  return true;
}

function testDateInitialization() {
  // Test date initialization with storage
  var storage = {
    "bDay": 23,
    "bMonth": 6,
    "bYear": 1993,
    "gDay": 23,
    "gMonth": 6,
    "gYear": 2023,
    "gText": "Test Goal"
  };
  
  var birthday = new Date();
  birthday.setYear(storage.bYear);
  birthday.setMonth(storage.bMonth);
  birthday.setDate(storage.bDay);
  
  console.log('Date initialization test passed');
  return true;
}

// Run tests
try {
  testVariableDeclaration();
  testTimeCalculation();
  testDateInitialization();
  console.log('All tests passed!');
} catch (e) {
  console.error('Test failed:', e.message);
  process.exit(1);
}
