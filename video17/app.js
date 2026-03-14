
// map
const arr = [5,1,3,2,6]

function double(x){
    return x*2
}
const output = arr.map(double);
console.log(output)

// Filter

// function isEven(x){
//     return x%2===0;
// }

// const output1 = arr.filter(isEven);
// console.log(output1)

//array function
const output1 = arr.filter((x)=>{
      return x>4;
});
console.log(output1)


//reduce
const output2 = arr.reduce((x)=>{
    
})