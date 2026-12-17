import { fizzBuzz } from "./fb.mjs";
if (process.argv.length < 4 || process.argv[3] === undefined || process.argv[2] === undefined) {
    console.log("Error: Specify a min and a max");
    process.exit(1);
}
const max = Number(process.argv[3]);
const min = Number(process.argv[2]);
checkArgs();
for(let i = min; i <= max; i++)
    console.log(fizzBuzz(i));
function checkArgs() {
    if(max < 0)
        console.log("Error: Max is not a positive int");
    else if(min < 0){
        console.log("Error: Min is not a positive int");
        process.exit(1);
    }
    else if(min > max)
        console.log("Error: Max must be greater than min");
}