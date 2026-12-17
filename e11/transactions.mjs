import * as fs from 'fs';
import { fileURLToPath } from 'url';
import { Transaction } from './Transaction.mjs';
import { isValidDate, isValidTime } from './date-time-utils.mjs';

main();

function main() {
    const filePath = fileURLToPath(new URL('./transactions.txt', import.meta.url));

    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return;
        }
        const transactions = [];
        const invalidSyntax = [];
        const invalidDateOrTime = [];
        const transactionPattern = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{8})([WD])(\d+\.\d{2})$/;

        data.split(/\r?\n/).forEach(line => {
            if (line === '') return;

            const match = line.match(transactionPattern);
            if (!match) {
                invalidSyntax.push(line);
                return;
            }

            const [, year, month, day, hours, minutes, accountNumber, transactionType, amount] =
                match;
            if (
                !isValidDate(Number(year), Number(month), Number(day)) ||
                !isValidTime(Number(hours), Number(minutes))
            ) {
                invalidDateOrTime.push(line);
                return;
            }

            transactions.push(
                new Transaction(
                    `${year}${month}${day}`,
                    `${hours}${minutes}`,
                    accountNumber,
                    transactionType,
                    Number(amount),
                ),
            );
        });
        console.log(`Checked ${getLineCount(data)} strings.`);
        console.log(`Found ${invalidSyntax.length} strings with invalid syntax.`);
        console.log(`Found ${invalidDateOrTime.length} strings with invalid date or time.`);
        console.log(`Created ${transactions.length} Transaction objects.`);

        console.log('');
        console.log(`*** Invalid Syntax (${invalidSyntax.length}) ***`);
        console.log('');
        invalidSyntax.forEach(line => console.log(`    ${line}`));

        console.log('');
        console.log(`*** Invalid Date/Time (${invalidDateOrTime.length}) ***`);
        console.log('');
        invalidDateOrTime.forEach(line => console.log(`    ${line}`));

        console.log('');
        console.log(`*** Valid Lines (${transactions.length} objects created) ***`);
        console.log('');
        transactions.forEach(transaction => {
            console.log(`    ${JSON.stringify(transaction)}`);
        });
    });
}

function getLineCount(data) {
    return data.split(/\r?\n/).filter(line => line !== '').length;
}
