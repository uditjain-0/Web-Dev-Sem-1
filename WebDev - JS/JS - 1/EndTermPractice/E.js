// function expressionhoisting(){
//     let sayHi = function(){
//         return "Hi";
//     }
// }

function funcExprTest() {
  try {
    return sayHi();
    var sayHi = function() { return "Hi"; };
  } catch {
    return "Not available";
  }
}
funcExprTest();