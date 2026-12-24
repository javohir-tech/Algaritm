function myFunction(age, lastName) {
    console.log(this.name, age, lastName)
}

const obj = { name: "Javohir" }

myFunction.call(obj, 22, "Suvonov")
myFunction.apply(obj, [22, "Javohir"])
const fn = myFunction.bind(obj, 23, "Suvonov")
setTimeout(()=>{
    fn()
} , 100)