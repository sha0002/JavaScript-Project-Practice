// function main() {
//     let count = 1;

//     function counter() {
//         console.log(count++)
//     }
//     return counter
// }

// const plus1 = main()

// plus1()
// plus1()
// plus1()

// function main(name) {
//     function first(){
//         console.log(name)
//     }
//     return first
// }

// const firstname = main("shashank")
// const firstname2 = main("raj")
// const firstname3 = main("hitesh")

// firstname()
// firstname2()
// firstname3()





function makeAdder(x) {
    return function (y) {
        return x+y
    };
}

const add5 = makeAdder(5);
const add10 = makeAdder(10);
const add20 = makeAdder(20);

console.log(add5(2)); // 7
console.log(add10(2)); // 12
// console.log(add20(10)); // 30




// Counter & Timer 

const textNum = document.querySelector('#countnum')
const btn = document.querySelector('#my-btn')
const btn2 = document.querySelector('#my-btn2')
const start = document.querySelector('#start')
const stop = document.querySelector('#stop')
const reset = document.querySelector('#reset')

// function textname(num){
//     function textfontchange (){
//         textFont.style.fontSize = `${num}px`
//     }
//     return textfontchange
// }

// const textis60 = textname(60)
// const textis70 = textname(70)
// const textis80 = textname(80)
// const textis90 = textname(90)


// btn.addEventListener('click',textis60)

// let count = 0;
// let interval;

// textNum.innerHTML = count;

// btn.addEventListener('click', () => {
//     return textNum.innerHTML = count++
// })

// btn2.addEventListener('click', () => {
//     return textNum.innerHTML = count--
// })

// setInterval(() => {
//     start.addEventListener('click', () => {
//         console.log(count++)
//         return textNum.innerHTML = count++
//     })
// }, 1000)


// start.addEventListener('click', () => {
//     interval = setInterval(() => {
//         count++;
//         console.log(count);
//         textNum.innerHTML = count;
//     }, 1000);
// });


// stop.addEventListener('click', () => {
//     clearInterval(interval)
// })

// reset.addEventListener('click', () => {

//     clearInterval(interval)
//     count = 0;
//     textNum.innerHTML = 0;
// })