function fn(a, b, c) {
    return a + b + c
}

const arr_1 = [1, 2, 3]
const arr_2 = [2, 3, 6]

function once(fn) {
    let call = 0

    return function (...args) {
        const res = fn(...args)
        call++
        if (call > 1) return undefined
        else return res
    }
}


const onceFn = once(fn)
console.log(onceFn(...arr_1))
console.log(onceFn(...arr_2))