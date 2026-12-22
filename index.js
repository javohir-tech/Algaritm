// high order function 2 shartdan birini bajarishi kerak 
// 1. funksiya qabul qiladi
// 2. funksiya qaytaradi  

// high order function
function ishla(fn){
    fn()
}


// high order function
function multiplier(n) {
    return x => x * n
}

const douple = multiplier(2)


// douple callback function 
console.log([1, 2, 3].map(douple))