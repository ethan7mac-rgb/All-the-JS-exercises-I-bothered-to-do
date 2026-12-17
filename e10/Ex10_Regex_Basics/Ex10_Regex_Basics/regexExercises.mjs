/*
 * Before You Start:
 *     Run the command `npm install` to install Mocha and Chai
 *
 * Instructions:
 *     1. Fill in the "regex" fields with regular expressions.
 *     2. Run the tests to see if they're correct.
 *
 * How to Run the Tests
 *     - To run all the tests:
 *           npm test
 *       OR
 *           npx mocha
 *     - To run a single test whose description contains a certain string:
 *           npx mocha --grep [the string]
 *       Example: to run only the octal number test, use the command:
 *           npx mocha --grep "octal"
 *
 * DO NOT CHANGE THE TESTING FILE, "test/test.mjs".
 */
export const exercises = [
    {
        description: "A string ending with 'day'",
        regex: /day$/,
    },
    {
        description:
            "A string containing only lower case letters and that is at least one character long",
        regex: /^[a-z]+$/,
    },
    {
        description: "An octal number (no leading 0s) ",
        regex: /^[1-7][0-7]*$/,
    },
    {
        description:
            "A string containing at least two numbers separated by non-digit characters",
        regex: /\d+\D+\d+/,
    },
    {
        description: "A date in YYYY-MM-DD format",
        regex: /^\d{4}-\d{2}-\d{1,2}$/,
    },
    {
        description: "A Canadian postal code",
        regex: /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ - ]?\d[ABCEGHJ-NPRSTV-Z]\d$/,
    },
];
