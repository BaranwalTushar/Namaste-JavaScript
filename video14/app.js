// setTimeout(function () {

//     console.log("timer")
// }, 5000)



// function x(y){
// console.log("x")
// y()
// }
// x(function y(){ //this y is a call back function.
// console.log("y")
// });


// ex-2
// call back function using Closure

// function attachEventListener(){
//    let count  = 0;
// document.getElementById("clicked").addEventListener("click me",function xyz(){
// console.log("Button clicked",++count);
// })

// }
// attachEventListener() // forming a closure.

 
//ex:-3

// function showResult(value) {
//   console.log(value)
  

  
// }

// doTask(21, showResult);
// // This will pop up an alert: "The result is:


// function doTask(data, callback) {
//   const result = data * 2;
//   callback(result);
// }


//ex-4

function getUserData(callback) {
  setTimeout(() => {
    callback({ id: 1, name: "Tushar" });
  }, 3000);
}

getUserData((user) => {
  console.log("User:", user);
});

         

