class PatternChecker {
    static #COLLECTION_PATTERN = new RegExp("^/capitals/?$");
    static #INDIVIDUAL_PATTERN = new RegExp("^/capitals/(\\d{5})$");

    /**
     * DO NOT CALL THE CONSTRUCTOR - USE STATIC METHODS
     */
    constructor() {}

    static isApiRequest(url) {
        return (
            this.#COLLECTION_PATTERN.test(url) ||
            this.#INDIVIDUAL_PATTERN.test(url)
        );
    }

    static isCollectionRequest(url) {
        return this.#COLLECTION_PATTERN.test(url);
    }

    static isIndividualRequest(url) {
        return this.#INDIVIDUAL_PATTERN.test(url);
    }

    static getIdFromUrl(url) {
        let res = null;
        if (this.isIndividualRequest(url)) {
            let reMatch = this.#INDIVIDUAL_PATTERN.exec(url);
            res = reMatch[1];
        }
        return res;
    }
}

export { PatternChecker };
