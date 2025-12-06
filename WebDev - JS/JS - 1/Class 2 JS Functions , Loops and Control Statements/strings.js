let str = 'Scaler School of Technology'


console.log(str)

console.log(str.length) //length of string
const slicedStr = str.slice(0 , 6)
console.log(slicedStr)


// toLowerCase and toUpperCase

const lowerStr = str.toLowerCase()

const upperStr = str.toUpperCase()

console.log(lowerStr)
console.log(upperStr)


// concat 

const str2 = 'scaler'
const str3 = 'school of technology'

// console.log(str2+" "+str3)

console.log(str2.concat(" " , str3))


// join and split

//join
const joinArr = ['a' , 'b' , 'c' , 'd']
const joinedStr = joinArr.join("")
console.log(joinedStr)

//split
const splitStr = 'a b c #d e #f'
const splitArr = splitStr.split("#")
console.log(splitArr)

const sentence2 = 'I #love to #Code'
let splitArr2 = sentence2.slice(0, 4)
const arr = splitArr2.split('#')
console.log(arr)
