// function x(){
//     var a = 7 ;
//     function y(){
//         console.log(a);
//     }

//     a = 100; // it will print 100 not 7 a is not persist reference of a persist
//   return y;
// }
// const z = x();
// console.log(z);
// z();



function z(){
  var b = 900;
  function x(){
    var a = 7 ;
    function y(){
      console.log(a,b);
    }
     y();
  }
  x()
}

z()


