export class Transaction {
    #date;
    #time;
    #accountNumber;
    #transactionType;
    #amount;

    constructor(date, time, accountNumber, transactionType, amount) {
        this.#date = date;
        this.#time = time;
        this.#accountNumber = accountNumber;
        this.#transactionType = transactionType;
        this.#amount = amount;
    }

    get date() {
        return this.#date;
    }

    get time() {
        return this.#time;
    }

    get accountNumber() {
        return this.#accountNumber;
    }

    get transactionType() {
        return this.#transactionType;
    }

    get amount() {
        return this.#amount;
    }

    toJSON() {
        return {
            date: this.#date,
            time: this.#time,
            accountNumber: this.#accountNumber,
            transactionType: this.#transactionType,
            amount: this.#amount,
        };
    }
}
