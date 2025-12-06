// function uniqueEvenNos(arr){
//     let A = [], c=0;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]%2===0 && A.includes(arr[i])===false){
//             A[c] = arr[i];
//             c++;
//         }
//     }
//     A.sort((a,b) => a-b);
//     return A;
// }

function uniqueEvenNos(arr){
    return (new Set(arr.filter(a => a%2 === 0).sort((a, b) => a -b)));
}

let abc = [1, 2, 3, 6, 1, 2, 7, 4, 8];
console.log(uniqueEvenNos(abc));