import { getWordCat } from "./wordSearch.mjs";
function cLog(err, cat){
    if(err) console.log(err);
    else console.log("Category is", cat);
}
getWordCat(process.argv[2].toString(), cLog);
