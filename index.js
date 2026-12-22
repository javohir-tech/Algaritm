const obj_1 = {
    name: "Javohir",
    age: 22,
    adress: {
        city: "Angren"
    },
    greet() { return "Salom" },
    last_name: undefined
}

// const obj_2 = structuredClone(obj_1)
const obj_3 = JSON.parse(JSON.stringify(obj_1))

console.log(obj_3)
// obj_2.age = 23 
// obj_2.adress.city = "Tashkent"

console.log(obj_1)
// console.log(obj_2)