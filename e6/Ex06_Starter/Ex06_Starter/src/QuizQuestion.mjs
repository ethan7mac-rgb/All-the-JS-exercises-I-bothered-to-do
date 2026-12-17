/**
 * 
 * @param {string} text The question text.
 * @param {string[]} choices Answer choices (0-based index).
 * @param {number} answerIndex Index of the correct choice.
 * @description Represents a single multiple-choice question.
 * @author Ethan MacDonald
 * @version 24-Sep-2026
 */
export class QuizQuestion {
    constructor(text, choices, answerIndex) {
    /**@property {string}*/
    this.text = text;
    /**@property {Array<string>}*/
    this.choices = choices;
    /**@property {number}*/
    this.answerIndex = answerIndex;
    }

    /**@methods */
    /**
     * @function isCorrect
     * @memberof QuizQuestion
     * @param {number} choiceIndex
     * @returns {boolean}
     */
    isCorrect(choiceIndex){
        return choiceIndex === this.answerIndex
    }
}