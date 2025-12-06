// function averageNos(arr){
//     let sum1 = 0
//     return arr.reduce((avg,sum,num)=>avg = (sum1+=sum)/num)
// }
// let ar= [2, 4, 4, 4, 2, 2]
// let abc = averageNos(ar)
// console.log(abc)

function average(nums) {
  if (nums.length === 0) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}