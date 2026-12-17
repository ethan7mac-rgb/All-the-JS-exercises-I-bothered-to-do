import * as fs from 'fs';

export async function getWordCat(word, callBack){
    let res = "not found";

    fs.readFile("vocabularies.json", function (err, data) {
        if (data) {
            let vocab = JSON.parse(data).vocabularies;

            for(let i=0; i<vocab.length;i++){
                if(vocab[i].words.includes(word))
                    res = vocab[i].categoryName;
            }
            
            callBack(null, res);
        }
        else 
            callBack("ERROR: Could not read file", null);
    });
}