// let input = document.getElementById('inputValue');
// let btn = document.querySelectorAll('button');

// let str = '';

// btn.forEach((button) => {
//     button.addEventListener('click', (e) => {
//         if (e.target.innerHTML == 'AC') {
//             str = "";
//             input.value = str;
//         }
//         // else if (e.target.innerHTML == "=") {

//         //     str = eval(str);
//         //     input.value = str;
//         // }
//         else if (e.target.innerText === "=") {
//             try {
//                 const result = eval(str);

// if (result === undefined || result === null || result === "undefined") {
//                     input.value = "0";   // or "" if you prefer empty
//                 } else {
//                     str = result.toString();
//                     input.value = str;
//                 }

//             } catch (err) {
//                 input.value = "Error";
//                 str = "";
//             }
//         }
//         else if (e.target.innerHTML == "DEL") {
//             str = str.substring(0, str.length - 1)
//             input.value = str;
//         }
//         else {
//             str += e.target.innerHTML
//             input.value = str;
//         }

//     })
// })


// let input = document.getElementById('inputValue')
// let btn = document.querySelectorAll('button')

// let str = '';
// btn.forEach((button) => {
//     button.addEventListener('click', (e) => {

//         if (e.target.innerHTML == "AC") {
//             str = "";
//             input.value = str;
//         }
//         else if (e.target.innerHTML === "DEL") {
//             str = str.substring(0, str.length - 1)
//             input.value = str;
//         }
//         else if (e.target.innerHTML === "=") {

//             let result = eval(str)

//             if (result === "undefined" || result === null || result === undefined) {
//                 input.value = 0
//             } else {
//                 str = result.toString()
//                 input.value = str;
//             }

//             // str = eval(str);
//             // input.value = str;
//         }
//         else {
//             str += e.target.innerHTML;
//             input.value = str;
//             console.log(e.target.innerHTML)
//         }
//     })
// })


let input = document.getElementById('inputValue')
let btn = document.querySelectorAll('button')

let str = '';
btn.forEach((button) => {
    button.addEventListener('click', (e) => {
        // console.log(e.target.innerHTML)
        if (e.target.innerHTML === 'AC') {
            str = '';
            input.value = str
        }
        else if (e.target.innerHTML === "DEL") {
            str = str.substring(0, str.length - 1)
            input.value = str;
        }
        else if (e.target.innerHTML === '=') {

            let result = eval(str)

            if (result === "undefined" || result === undefined || result === null) {
                // str = ""
                input.value = 0
            } else {
                str = result.toString()
                input.value = str
            }

            // str = eval(str)
            // input.value = str
        }

        else {
            str += e.target.innerHTML
            input.value = str
            console.log(e.target.innerHTML)
        }

    })
})


const arr = document.querySelector('.addArray')

const dummyapi = "https://dummyjson.com/products"


const getApi = async () => {

    try {

        const res = await fetch(dummyapi)
        // console.log(res.json())
        const data = await res.json()
        console.log(data.products)
        arr.innerHTML = data.products.map((element, index) => {
            return `
                <div class="card" key="${index}">
                    <img src="${element.images?.[0]}" alt="${element.title}" 
                    <div class="card-body">
                        <h3>${element.title}</h3>
                        <p>${element.description}</p>
                    </div>
                </div>
                `;
        }).join("");
    } catch (error) {
        console.log({ message: error })
    }
}
// console.log("hello world")
// getApi()








// const getAPI = async () => {
//     try {
//         const res = await fetch(dummyapi)
//         const data = await res.json()
//         console.log(data.products)
//         const getpost = await data.products

//         arr.innerHTML = getpost.map((element, index) => {
//             return `
//                 <div class="card" key="${index}">
//                     <img src="${element.images?.[0]}" alt="${element.title}" />

//                     <div class="card-body">
//                         <h3>${element.title}</h3>
//                         <p>${element.description}</p>
//                     </div>
//                 </div>
// `;
//         }).join("");



//     } catch (error) {
//         console.error("fetching error data", error)
//     }
// }

// getAPI()