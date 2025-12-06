// Q1. Default to Zero Write a function safeAdd(a, b) that adds two numbers but if either is undefined, treat it as 0. Use let and const only.

// Q2. Block Scope Test Inside a function, declare count = 5 with var. Inside an if block, declare another count = 10 with let. Return both values in an array.

// Q3. Const Object Mutation Create a constant object settings with {theme:"light"}. Change theme to "dark" and return the object.

// Q4. Hoisting with Multiple Vars Inside a function, assign x = 1 before declaring it with var. Then declare var x = 2. Return x.

// Q5. Function Expression Hoisting Declare a variable sayHi as a function expression that returns "Hi". Try to call it before it’s defined, wrap in try/catch, and return "Not available" if it fails.

//1

function safeAdd(a, b){
    let x = a ?? 0;
    let y = a ?? 0;
    return x+y;
}

//2

function blockSpoceTest(){
    var count = 5;
    var BlockCount;
    if(true){
        let count = 10;
        BlockCount = count;
    }
    return(BlockCount, count);
}

//3

function objectMutation(){
    const obj = {theme: "light"};
    obj.theme = "dark";
    return obj;
}

//4

function MultipleVars(){
    x = 1;
    var x = 2;
    return x;
}

//5

function expressionHoisting(){
    try{
        return sayHi();    
        let sayHi = function(){ 
            console.log("hi");
        }
    }
    catch{
        console.log("Not Available");
    }
}