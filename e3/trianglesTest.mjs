import { classifyTriangle } from "./triangles.mjs";
import fs from 'fs';

function main(){
    fs.readFile("cases.json", displayRes);
}

function displayRes(err, data) {
    if (err != null)
        console.log(err);

    else {
        let cases = JSON.parse(data).testCases;

        for (let i = 0; i < cases.length; i++) {
            let tri = cases[i];
            let sides = tri.sides;
            let result = "FAIL";

            if (classifyTriangle(...sides) === tri.expected)
                result = 'PASS';

            console.log(`Inputs: {${sides}}, Expected: ${tri.expected}, Actual: ${classifyTriangle(...sides)} ---> ${result}`);
        }
    }
}
main();