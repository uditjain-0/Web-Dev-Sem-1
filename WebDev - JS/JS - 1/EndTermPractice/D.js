// function hoistingmultiple() {
//     x=1;
//     var x=2;
//     return x;
// }

function hoistVars() {
  x = 1;    // works because var x is hoisted
  var x = 2;
  return x; // final value is 2
}
hoistVars();