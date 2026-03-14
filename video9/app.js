// var a = 100;
// {
//     // Compound Statement
//            var a = 10;
//            let b = 20;
//            const c = 30;
      
//            console.log(a);
//            console.log(b);
//            console.log(c);    
// }
//            console.log(a);
           
//            console.log(b);

//            console.log(c); 
           



function makeCounter() {
  let count = 0;
  return () => ++count;
}
const c = makeCounter();
console.log(c())



// var a = 100; // This known shadowing
// { 
//     // Compound Statement
//            var a = 10;
//            let b = 20;
//            const c = 30;
      
//            console.log(a); // output will 10 
//            console.log(b);
//            console.log(c);    
// }
//            console.log(a); // output will 10 because they are targeting same memory location.
         


// let a = 100; // This known shadowing
// {
//     // Compound Statement
//            let a = 10;
//            let b = 20;
//            const c = 30;
      
//            console.log(a);  // output 10
//            console.log(b);
//            console.log(c);    
// }
//            console.log(a); //output 100 becausee memory targeting different scope is changed

//  // same for const like let.          


// const a = 20;

// {
//     const a = 100;
//     {
//         const a = 200;
//         // console.log(a); // output 200
        
//     }
//       // console.log(a);// output 100
// }
//   console.log(a);// output 20 ... these cincept is lexical scope chain