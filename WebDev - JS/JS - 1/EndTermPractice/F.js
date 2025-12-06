function oddSquares(arr){
    // return arr.filter((num)=>num%2!==0).map((num)=>num*num)
    return (arr.map((num)=>num = num*num)).filter((num)=>num%2!==0)
}
let ar= [1, 2, 3, 4, 5, 6]
let abc = oddSquares(ar)
console.log(abc)