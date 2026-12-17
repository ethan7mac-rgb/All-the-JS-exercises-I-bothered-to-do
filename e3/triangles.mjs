function classifyTriangle(a, b, c){
    if (a <= 0 || b <= 0 || c <= 0 || a + b <= c || a + c <= b || b + c <= a)
        return "Not A Triangle";
    if (a === b && b === c)
        return "Equilateral";
    if (a === b || a === c || b === c) 
        return "Isosceles";
    return "Scalene";
}
export {classifyTriangle};