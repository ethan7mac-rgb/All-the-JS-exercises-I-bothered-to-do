export class Transaction {
    constructor(transactionID, accountNumber, transactionType, amount) {
        this.transactionID = transactionID;
        this.accountNumber = accountNumber;
        this.transactionType = transactionType;
        this.amount = amount;
    }

    isDeposit() {
        return this.transactionType === "D";
    }

    isWithdrawal() {
        return this.transactionType === "W";
    }

    toCSV() {
        return `${this.transactionID},${this.accountNumber},${this.transactionType},${this.amount}`;
    }
}
