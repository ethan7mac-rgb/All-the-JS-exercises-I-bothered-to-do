function FizzBuzz (num){
    for(let i = 1; i<= num; i++)
    {
        if(i % 15 === 0){
            item = "FizzBuzz";
        }
        else if(i % 3 === 0){
            item = "Fizz";
        }
        else if(i % 5 === 0){
            item = "Buzz";
        }
        else{
            item = i;
        }
    }
}

