    //   Ex 1
      
      console.log("Start");
       setTimeout(function cb(){
        console.log("callback");
       }, 5000);
       
       console.log("End")

    //    Ex 2

    // console.log("start");
    // document.getElementById("btn").addEventListener("click", function cb(){
    //     console.log("callback")
    // });

    // console.log("End")


    // Ex 3
    console.log("start")

    setTimeout(function cbT(){
        console.log("CB settimeout");
    },5000)

    fetch("https://api.netflix.com")
    .then(function cbF(){
        console.log("CB Netflix");
    })

    console.log("End");