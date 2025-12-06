function fizzBuzz(n) {
  // Write your code here
  // Use console.log to output the result
  n = 21;
    for(let i=1; i<=n; i++){
        if(i%3===0 && i%5===0){
            console.log("FizzBuzz");
        } else if(i%3===0){
            console.log("Fizz");
        } else if(i%5===0){
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}
function isNullishEqual(a, b){
    if(a==null && b==undefined || a==null && b==null || a==undefined && b==undefined || a==undefined && b==null)
        return 'true';
    else
        return 'false';
}
console.log(isNullishEqual(null, undefined));
// console.log(fizzBuzz(21));