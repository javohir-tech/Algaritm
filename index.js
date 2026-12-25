const arr = [1, 2, 3, 4]
const init = 0

function sum(accum, curr) {
    return accum + curr
}


function reduce(arr, fn, init) {
    let sum = init
    for (let i = 0; i < arr.length; i++) {
        sum = fn(sum, arr[i])
    }

    return sum
}

console.log(reduce(arr, sum, init))