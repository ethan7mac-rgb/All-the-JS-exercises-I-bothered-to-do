import { assert } from "chai";
import { exercises } from "../regexExercises.mjs";

describe("A string ending with 'day'", function () {
    let re = exercises[0].regex;
    describe("should match", function () {
        let expected = true;
        it("day", function () {
            let input = "day";
            let actual = re.test(input);
            assert.equal(actual, expected);
        });
        it("yesterday", function () {
            let input = "yesterday";
            let actual = re.test(input);
            assert.equal(actual, expected);
        });
        it("tomorrow is another day", function () {
            let input = "tomorrow is another day";
            let actual = re.test(input);
            assert.equal(actual, expected);
        });
        it("the midterm is on Friday", function () {
            let input = "the midterm is on Friday";
            let actual = re.test(input);
            assert.equal(actual, expected);
        });
    });
    describe("should NOT match", function () {
        let expected = false;
        it("day1", function () {
            let input = "day1";
            let actual = re.test(input);
            assert.equal(actual, expected);
        });
        it("yesterday is gone", function () {
            let input = "yesterday is gone";
            let actual = re.test(input);
            assert.equal(actual, expected);
        });
        it("one day at a time", function () {
            let input = "one day at a time";
            let actual = re.test(input);
            assert.equal(actual, expected);
        });
    });
});

describe("A string containing only lowercase letters", function () {
    let re = exercises[1].regex;
    describe("should match", function () {
        let expected = true;
        for (let input of ["a", "hello", "abc", "zebra"]) {
            it(input, function () {
                assert.equal(re.test(input), expected);
            });
        }
    });
    describe("should NOT match", function () {
        let expected = false;
        for (let input of [
            "",
            "Hello",
            "ABC",
            "abc123",
            "hello world",
            "abc!",
        ]) {
            it(JSON.stringify(input), function () {
                assert.equal(re.test(input), expected);
            });
        }
    });
});

describe("An octal number (no leading 0s)", function () {
    let re = exercises[2].regex;
    describe("should match", function () {
        let expected = true;
        for (let input of ["7", "700", "777", "76543210"]) {
            it(input, function () {
                assert.equal(re.test(input), expected);
            });
        }
    });
    describe("should NOT match", function () {
        let expected = false;
        for (let input of ["0", "067", "708", "780", "807"]) {
            it(input, function () {
                assert.equal(re.test(input), expected);
            });
        }
    });
});

describe("A string containing at least two numbers separated by non-digit characters", function () {
    let re = exercises[3].regex;
    describe("should match", function () {
        let expected = true;
        for (let input of [
            "123 abc 456",
            "a1b2c",
            "12 34",
            "123-456",
            "1, 2, and 3",
            "blah blah 345 blah 678 blah",
        ]) {
            it(input, function () {
                assert.equal(re.test(input), expected);
            });
        }
    });
    describe("should NOT match", function () {
        let expected = false;
        for (let input of [
            "",
            "abc",
            "123",
            "abc123def",
            "123456",
            "no numbers here",
        ]) {
            it(JSON.stringify(input), function () {
                assert.equal(re.test(input), expected);
            });
        }
    });
});

describe("A date in YYYY-MM-DD format", function () {
    let re = exercises[4].regex;
    describe("should match", function () {
        let expected = true;
        for (let input of ["2023-01-01", "2023-12-31"]) {
            it(input, function () {
                assert.equal(re.test(input), expected);
            });
        }
    });
    describe("should NOT match", function () {
        let expected = false;
        for (let input of [
            "20230101",
            "2023-1-1",
            "20234-127-31",
            "2023-127-31",
            "2023-12-314",
        ]) {
            it(input, function () {
                assert.equal(re.test(input), expected);
            });
        }
    });
});

describe("A Canadian postal code", function () {
    let re = exercises[5].regex;
    describe("should match", function () {
        let expected = true;
        for (let input of ["M5W1E6", "M5W 1E6"]) {
            it(input, function () {
                assert.equal(re.test(input), expected);
            });
        }
    });
    describe("should NOT match", function () {
        let expected = false;
        for (let input of ["M5W1EX", "M5W16E", "M5W1E", "M5W1E6X", "M5W1E67"]) {
            it(input, function () {
                assert.equal(re.test(input), expected);
            });
        }
    });
});
