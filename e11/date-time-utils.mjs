/**
 * Do the specified year, month, and day make a valid date?
 *
 * @param {number} year - a year greater than 0
 * @param {number} month - a month in the range [1,12]
 * @param {number} day - a day in the range [1,31]
 * @returns true if the inputs represent a valid date; false otherwise
 */
function isValidDate(year, month, day) {
    let res = true;

    if (year < 1 || month < 1 || day < 1 || month > 12 || day > 31) {
        res = false;
    } else if (
        (month === 4 || month === 6 || month === 9 || month === 11) &&
        day > 30
    ) {
        res = false;
    } else if (month === 2) {
        if (day > 29) {
            res = false;
        } else if (day === 29 && !isLeapYear(year)) {
            res = false;
        }
    }

    return res;
}

/**
 * Do the specified hours and minutes make a valid time?
 *
 * @param {number} hours the hours in the range [0,23]
 * @param {number} minutes the minutes in the range [0,59]
 * @returns true if the inputs represent a valid time; false otherwise
 */
function isValidTime(hours, minutes) {
    let res = true;

    if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
        res = false;
    }

    return res;
}

/**
 * Is a year a leap year?
 *
 * @param {number} y - the year to check
 * @returns true if y is a leap year; false otherwise
 */
function isLeapYear(y) {
    let res;
    if (y % 400 === 0) {
        res = true;
    } else if (y % 100 === 0) {
        res = false;
    } else if (y % 4 === 0) {
        res = true;
    } else {
        res = false;
    }
    return res;
}

export { isValidDate, isValidTime };
