// // function statement 
// a()
// b()
// function a(){
//     console.log("a called") // a will execute 
// }

// // function expression
// var b = function(){
//     console.log("b called") // b will not execute this is the difference between statement and expression.
// }


//anonymous function
// function () {
   
// }

//Named function expression
 
//ex 1 of first class function
// var b = function xyz(){
//     console.log("b called")
// }

// console.log(b)
// b()
//xyz() // reference error   we can not call 

//ex 2 of first class function
function xyz(){
    return function(){

    
    console.log("b")
}
}
const abc = xyz();
abc()

// Arrow function



