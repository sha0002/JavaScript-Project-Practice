const obj = {
    username: "Shashank",
    price: 99999,
    func: function () {
        console.log(`${this.username} welcome to website`);
        // console.log(this)
    }

}
obj.func()
obj.username = "Rohit"
obj.func()

// console.log(this)

// function one(num1,num2){
// return num1+num2
// }

// function one(){
// console.log(this)
// }

// const one = () => {
//     console.log(this)
// }

// function one(){
//     let username = "Shashank"
//     console.log(this.username)
// }

// const one = function () {
//     let username = "Shashank"
//     console.log(this.username)
// }

// const one = () => {
//     let username = "Shashank"
//     console.log(this.username)
// }

const one = ()=>  ({username:"Shashank"})


// one()
console.log(one())



