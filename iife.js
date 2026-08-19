(function one() {
    // console.log("hello World")

    const arr = ["shashank", "hitesh", "rahul", "varun", "lucky"]
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i])
        // console.log(ele)
    }
})();
// one()


(() => {
    const sha = ["shashank", "hitesh", "rahul", "varun", "lucky"]
    // let sha = "sha"
    function two() {
        sha.forEach((element) => console.log(element))
    }
    two()
})();

(function addtwo (name){
    console.log(`${name}`)
})('World')