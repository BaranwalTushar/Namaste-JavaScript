// function x() {
//     for (var i = 1; i <= 5; i++) {
//         setTimeout(function () {
//             console.log(i)
//         }, i*3000)
//     }

//     console.log("Namste javascript")
// }
// x() // output 6,6,6,6,6

function x() {
    for (let i = 1; i <= 5; i++) {
        setTimeout(function () {
            console.log(i)
        }, i*3000)
    }

    console.log("Namste javascript")
}
x() 