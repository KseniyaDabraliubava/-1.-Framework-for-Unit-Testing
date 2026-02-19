import { assert } from 'chai';
import { Calculator } from '../src/calculator';

const calc = new Calculator();

describe('Positive tests', () => {

    describe('add()', () => {

        it('Addition = 9', () => {
            const result = calc.add(2, 3, 2, 2);
            assert.strictEqual(result, 9);
        });

        it('Return 0', () => {
            const result = calc.add(0);
            assert.strictEqual(result, 0);
        });

        it('Return 0 if no arguments are passed', () => {
            const result = calc.add();
            assert.strictEqual(result, 0);
        });

        it('Addition = 0', () => {
            const result = calc.add(-5, 5);
            assert.strictEqual(result, 0);
        });

        it('Addition = 3.3', () => {
            // input: 1.1, 2.2
            // output: ~3.3
            const result = calc.add(1.1, 2.2);
            assert.approximately(result, 3.3, 1e-10);
        });

    });

    describe('substract()', () => {

        it('Substract = 5', () => {
            const result = calc.substract(10, 5);
            assert.strictEqual(result, 5);
        });

        it('Substract = -2', () => {
            const result = calc.substract(4, 6);
            assert.strictEqual(result, -2);
        });

        it('Substract = 0', () => {
            const result = calc.substract(0, 0);
            assert.strictEqual(result, 0);
        });

        it('Substract = 4', () => {
            const result = calc.substract(-3, -7);
            assert.strictEqual(result, 4);
        });

    });

    describe('multiply()', () => {

        it('Multiply = 16', () => {
            const result = calc.multiply(8, 2);
            assert.strictEqual(result, 16);
        });

        it('Multiply = 0', () => {
            const result = calc.multiply(0, 999);
            assert.strictEqual(result, 0);
        });

        it('Multiply = 6', () => {
            const result = calc.multiply(-2, -3);
            assert.strictEqual(result, 6);
        });

    });

    describe('divide()', () => {

        it('Divide = 4', () => {
            const result = calc.divide(8, 2);
            assert.strictEqual(result, 4);
        });

        it('Divide = 0', () => {
            const result = calc.divide(0, 5);
            assert.strictEqual(result, 0);
        });

        it('Divide = 5', () => {
            const result = calc.divide(-10, -2);
            assert.strictEqual(result, 5);
        });

    });

});


describe('Negative tests', () => {

    describe('divide()', () => {

        it('Сan not devide by zero', () => {
            assert.throws(
                () => calc.divide(5, 0),
                Error,
                'Can not devide by zero'
            );
        });

        it('Can not devide by zero', () => {
            assert.throws(
                () => calc.divide(-5, 0),
                Error,
                'Can not devide by zero'
            );
        });

        it('Can not devide by zero', () => {
            assert.throws(
                () => calc.divide(0, 0),
                Error,
                'Can not devide by zero'
            );
        });

        it('The error message must match', () => {
            try {
                calc.divide(5, 0);
                assert.fail('Error');
            } catch (err) {
                assert.instanceOf(err, Error);
                assert.strictEqual((err as Error).message, 'Can not devide by zero');
            }
        });

    });

    describe('NaN', () => {

        it('add(NaN, 1) Return NaN', () => {
            const result = calc.add(NaN, 1);
            assert.isNaN(result);
        });

        it('substract(NaN, 5) Return NaN', () => {
            const result = calc.substract(NaN, 5);
            assert.isNaN(result);
        });

        it('multiply(NaN, 2) Return NaN', () => {
            const result = calc.multiply(NaN, 2);
            assert.isNaN(result);
        });

        it('divide(NaN, 2) Return NaN', () => {
            const result = calc.divide(NaN, 2);
            assert.isNaN(result);
        });

    });

    describe('Infinity', () => {

        it('multiply(Infinity, 2) Return Infinity', () => {
            const result = calc.multiply(Infinity, 2);
            assert.strictEqual(result, Infinity);
        });

        it('add(Infinity, -Infinity) Return NaN', () => {
            const result = calc.add(Infinity, -Infinity);
            assert.isNaN(result);
        });

        it('divide(1, Infinity) Return 0', () => {
            const result = calc.divide(1, Infinity);
            assert.strictEqual(result, 0);
        });

    });

    describe('Boundary values', () => {

        it('add(MAX_VALUE, MAX_VALUE) Return Infinity — full', () => {
            const result = calc.add(Number.MAX_VALUE, Number.MAX_VALUE);
            assert.strictEqual(result, Infinity);
        });

        it('multiply(MIN_VALUE, 0.1) Return 0', () => {
            const result = calc.multiply(Number.MIN_VALUE, 0.1);
            assert.strictEqual(result, 0);
        });

        it('divide(0.1 + 0.2, 1) Should not be exactly equal to 0.3', () => {
            const result = calc.divide(0.1 + 0.2, 1);
            assert.notStrictEqual(result, 0.3);
        });

        it('multiply(0.1, 3) should not be exactly equal to 0.3', () => {
            const result = calc.multiply(0.1, 3);
            assert.notStrictEqual(result, 0.3);
        });

    });

});