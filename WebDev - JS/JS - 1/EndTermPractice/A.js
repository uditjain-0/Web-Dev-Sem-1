// function safeAdd(a, b){
//     if(a=='undefined'){
//         a=0;
//     }
//     if(b=='undefined'){
//         b=0;
//     }
//     return a+b;
// }

function safeAdd(a, b) {
  let x = a ?? 0; // if a is undefined → 0
  let y = b ?? 0; // if b is undefined → 0
  return x + y;
}