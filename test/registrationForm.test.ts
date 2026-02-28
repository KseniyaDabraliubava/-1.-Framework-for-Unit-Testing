import { assert } from 'chai';
import { RegistrationForm } from '../src/registrationForm';

const form = new RegistrationForm();

describe('Positive tests', () => {

    describe('validateName()', () => {

        it('Should return isValid: true for valid name "Spok""', () => {
            const result = form.validateName('Spok');
            assert.isTrue(result.isValid);
            assert.isUndefined(result.error);
        });

        it('Should return isValid: true for the 2-character name "Sp"', () => {
            const result = form.validateName('Sp');
            assert.isTrue(result.isValid);
        });

        it('Should return isValid: true for a 20-character name', () => {
            const result = form.validateName('Spoooooooooooooooook');
            assert.isTrue(result.isValid);
        });

    });

    describe('validateLastName()', () => {

        it('Should return isValid: true for a valid last name "Kirk"', () => {
            const result = form.validateLastName('Kirk');
            assert.isTrue(result.isValid);
        });

        it('Should return isValid: true for the 2-character last name "Li"', () => {
            const result = form.validateLastName('Li');
            assert.isTrue(result.isValid);
        });

        it('Should return isValid: true for a 30-character last name', () => {
            const result = form.validateLastName('Kiiiiiiiiiiiiiiiiiiiiiiiiiirk');
            assert.isTrue(result.isValid);
        });

    });

    describe('validateEmail()', () => {

        it('Should return isValid: true for a valid email "spok@test.com"', () => {
            const result = form.validateEmail('spok@test.com');
            assert.isTrue(result.isValid);
        });

        it('Should return isValid: true for email with numbers', () => {
            const result = form.validateEmail('spok123@example.com');
            assert.isTrue(result.isValid);
        });

        it('Should return isValid: true for email with dots in the name', () => {
            const result = form.validateEmail('spok.kirk@gmail.com');
            assert.isTrue(result.isValid);
        });

    });

    describe('validatePassword()', () => {

        it('Should return isValid: true for a valid password', () => {
            const result = form.validatePassword('Password1!');
            assert.isTrue(result.isValid);
        });

        it('Should return isValid: true for password with different special characters', () => {
            const result = form.validatePassword('Test@123');
            assert.isTrue(result.isValid);
        });

        it('Should return isValid: true for password with 20 characters', () => {
            const result = form.validatePassword('Password123!@#$%^&*(');
            assert.isTrue(result.isValid);
        });

    });

    describe('validateCheckbox()', () => {

        it('Should return isValid: true when checkbox is checked', () => {
            const result = form.validateCheckbox(true);
            assert.isTrue(result.isValid);
        });

        it('Should return isValid: true for repeated validation of true', () => {
            const result = form.validateCheckbox(true);
            assert.isTrue(result.isValid);
            assert.isUndefined(result.error);
        });

        it('Should always return isValid: true for true value', () => {
            const result = form.validateCheckbox(true);
            assert.deepEqual(result, {isValid: true});
        });

    });

});


describe('Negative tests', () => {

    describe('validateName() - invalid data', () => {

        it('Should return error for empty string', () => {
            const result = form.validateName('');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'The first name cannot be empty!');
        });

        it('Should return error for string with only spaces', () => {
            const result = form.validateName('   ');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'The first name cannot be empty!');
        });

        it('Should return error for too long name', () => {
            const result = form.validateName('Spoooooooooooooooooooooook');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'The first name should contain 2 to 20 characters');
        });

    });

    describe('validateLastName() - invalid data', () => {

        it('Should return error for empty string', () => {
            const result = form.validateLastName('');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'The last name cannot be empty!');
        });

        it('Should return error for last name with 1 character', () => {
            const result = form.validateLastName('A');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'The last name should contain 2 to 30 characters');
        });

        it('Should return error for too long last name', () => {
            const result = form.validateLastName('Smithhhhhhhhhhhhhhhhhhhhhhhhhhh');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'The last name should contain 2 to 30 characters');
        });

    });

    describe('validateEmail() - invalid data', () => {

        it('Should return error for empty string', () => {
            const result = form.validateEmail('');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'Email is required field!');
        });

        it('Should return error for email without @ symbol', () => {
            const result = form.validateEmail('testtest.com');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'Incorrect email format');
        });

        it('Should return error for email without domain', () => {
            const result = form.validateEmail('test@');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'Incorrect email format');
        });

    });

    describe('validatePassword() - invalid data', () => {

        it('Should return error for empty string', () => {
            const result = form.validatePassword('');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'Password is required field!');
        });

        it('Should return error for too short password', () => {
            const result = form.validatePassword('Pass1!');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'Password must contain 8 to 20 characters');
        });

        it('Should return error for password without uppercase letter', () => {
            const result = form.validatePassword('password1!');
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'Password must contain at least one uppercase letter');
        });

    });

    describe('validateCheckbox() - invalid data', () => {

        it('Should return error when checkbox is not checked', () => {
            const result = form.validateCheckbox(false);
            assert.isFalse(result.isValid);
            assert.equal(result.error, 'Accepting Terms of Use & Privacy Policy is required');
        });

        it('Should always return error for false value', () => {
            const result = form.validateCheckbox(false);
            assert.deepEqual(result, {
                isValid: false,
                error: 'Accepting Terms of Use & Privacy Policy is required'
            });
        });

        it('Should check that error contains correct text', () => {
            const result = form.validateCheckbox(false);
            assert.include(result.error!, 'Terms of Use');
        });

    });

});