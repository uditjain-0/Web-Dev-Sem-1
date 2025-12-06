// function second(){
//     var count = 5;
//     if(any){
//         let count = 10;
//     }
//     return count;
// }

function blockScopeTest() {
  var count = 5; // function scoped
  let blockCount;
  if (true) {
    let count = 10; // block scoped
    blockCount = count;
  }
  return [blockCount, count];
}
console.log(blockScopeTest());