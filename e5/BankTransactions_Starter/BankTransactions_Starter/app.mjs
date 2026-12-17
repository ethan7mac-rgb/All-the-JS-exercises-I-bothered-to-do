import { readFile, writeFile } from "fs/promises";
import { Account } from "./entity/Account.mjs";
import { Transaction } from "./entity/Transaction.mjs";

if (checkCommandLineArguments()) {
    main();
}

async function main() {
    // Get the file names from the command line.
    const accountsFileName = process.argv[2];
    const transactionsFileName = process.argv[3];
    const updatedAccountsFileName = process.argv[4];

    try {
        // Get the account and transaction information from the files.
        const accountsData = await readFile(accountsFileName, "utf8");
        const transactionsData = await readFile(transactionsFileName, "utf8");

        // Create the array of accounts and the array of transactions.
        let accounts = createAccounts(accountsData);
        let transactions = createTransactions(transactionsData);

        processTransactions(accounts, transactions);
        await writeAccountsToFile(accounts, updatedAccountsFileName);
    } catch (err) {
        console.log(err.message);
    }
}

function createAccounts(accountsData) {
    let res = [];

    let lines = accountsData.split("\r\n");
    lines.forEach((line) => {
        let tokens = line.split(",");
        let accountID = Number(tokens[0]);
        let accountType = tokens[1];
        let balance = Number(tokens[2]);
        res.push(new Account(accountID, accountType, balance));
    });

    return res;
}

function createTransactions(transactionsData) {
    let res = [];

    let lines = transactionsData.split("\r\n");
    lines.forEach((line) => {
        let tokens = line.split(",");
        let transactionID = Number(tokens[0]);
        let accountID = Number(tokens[1]);
        let transactionType = tokens[2];
        let amount = Number(tokens[3]);
        res.push(
            new Transaction(transactionID, accountID, transactionType, amount),
        );
    });

    return res;
}

function processTransactions(accounts, transactions) {
    transactions.forEach((t) => {
        let ok = false;
        let acc = findAccountByNumber(accounts, t.accountNumber);
        if (acc !== null) {
            let amount = t.amount;
            if (t.isDeposit()) {
                ok = acc.deposit(amount);
            } else if (t.isWithdrawal()) {
                ok = acc.withdraw(amount);
            }
        }
        console.log(
            (ok ? "processed" : "*SKIPPED ") + " --> {" + t.toCSV() + "}",
        );
    });
}

function findAccountByNumber(accounts, accNum) {
    let res = null;
    for (let i = 0; i < accounts.length; i++) {
        let acc = accounts[i];
        if (acc.accountNumber === accNum) {
            res = acc;
            break;
        }
    }
    return res;
}

async function writeAccountsToFile(accounts, updatedAccountsFileName) {
    let accountsData = "";
    for (let a of accounts) {
        accountsData += a.toCSV() + "\r\n";
    }
    await writeFile(updatedAccountsFileName, accountsData, "utf8");
}


function checkCommandLineArguments() {
    let ok = true;
    if (process.argv.length !== 5) {
        console.log(
            "Usage: node app accountsFile transactionsFile updatedAccountsFile",
        );
        ok = false;
    }
    return ok;
}
