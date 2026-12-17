import { createInterface } from "node:readline/promises";
const input = process.stdin; // stdin is the keyboard
const output = process.stdout; // stdout is the monitor (screen)
const reader = createInterface({ input, output });

main();

async function main() {
    let go = true;
    while(go){
        let command = ( await reader.question("Enter calculation (or 'help' or 'quit'): ")).trim().toLowerCase();
        let args = command.split(" ");
        if(args.length !== 3){
            switch(command){
                case "help":
                    console.log("Valid commands have the form: A OP B \n  where A and B are numbers and \n  OP is one of {ADD, SUB, MUL, DIV}\nExample: 4 MUL 7")
                    break;
                case "quit":
                    go = false;
                    break;
                default:
                    console.log("ERROR: must be three parameters");
                    break;
            }
        }
        else {
            let a = args[0];
            let op = args[1];
            let b = args[2];
            let err = false;
            if(isNaN(Number(a))){
                console.log(`ERROR: ${a} is not a Number`);
                err = true;
            }
            else if(isNaN(Number(b))){
                console.log(`ERROR: ${b} is not a Number`);
                err = true;
            }
            if(Number(b) === 0){
                console.log(`ERROR: cannot divide by 0`);
                err = true;
            }
            if(!err){
                let rNum = calculation(Number(a), op, Number(b));
                if(rNum != null) console.log(`RESULT: ${rNum}`);
            }
        }
    }
    reader.close();
}

function calculation(a, op, b){
    let rNum = null;
    switch(op.toLowerCase()){
        case "add":
            rNum = a+b;
            break;
        case "sub":
            rNum = a-b;
            break;
        case "mul":
            rNum = a*b;
            break;
        case "div":
            rNum = a/b;
            break;
        default:
            console.log(`ERROR: '${op}' is not a valid operation`);
            break;
    }
    return rNum;
}