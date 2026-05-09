const assert = require('assert');
const Calculator = require('./calculator.js');

function runTests() {
    console.log("Running calculator tests...");

    const calc = new Calculator();

    // Test append
    assert.strictEqual(calc.append('5'), '5', "Append '5' should return '5'");
    assert.strictEqual(calc.append('+'), '5+', "Append '+' should return '5+'");
    assert.strictEqual(calc.append('3'), '5+3', "Append '3' should return '5+3'");

    // Test calculate
    assert.strictEqual(calc.calculate(), '8', "Calculate '5+3' should return '8'");

    // Test clear
    assert.strictEqual(calc.clear(), '', "Clear should return ''");

    // Test multiple operations
    calc.append('10');
    calc.append('-');
    calc.append('2');
    calc.append('*');
    calc.append('3');
    assert.strictEqual(calc.calculate(), '4', "Calculate '10-2*3' should return '4' (due to standard precedence)");

    calc.clear();
    calc.append('10');
    calc.append('/');
    calc.append('2');
    assert.strictEqual(calc.calculate(), '5', "Calculate '10/2' should return '5'");

    // Test division by zero
    calc.clear();
    calc.append('5');
    calc.append('/');
    calc.append('0');
    assert.strictEqual(calc.calculate(), 'Error', "Division by zero should return 'Error'");

    // Test invalid syntax
    calc.clear();
    calc.append('5');
    calc.append('+');
    calc.append('+');
    calc.append('3');
    assert.strictEqual(calc.calculate(), 'Error', "Invalid syntax should return 'Error'");

    // Test decimals
    calc.clear();
    calc.append('5.5');
    calc.append('+');
    calc.append('2.2');
    assert.strictEqual(calc.calculate(), '7.7', "Calculate '5.5+2.2' should return '7.7'");

    console.log("All tests passed!");
}

runTests();
