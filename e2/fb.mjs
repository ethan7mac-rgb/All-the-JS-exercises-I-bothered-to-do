function fizzBuzz (i){
    let item = i;
    if(i % 15 === 0)
        item = "FizzBuzz";
    else if(i % 3 === 0)
        item = "Fizz";
    else if(i % 5 === 0)
        item = "Buzz";
    return item
}
export {fizzBuzz};