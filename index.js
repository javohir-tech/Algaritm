function plusone(n) {
    return n + 1
}

function plusI(n, i) {
    return n + i
}

const arr = [1, 2, 3]

function map(arr, callback) {
    const res = []
    for (let i = 0; i < arr.length; i++) {
        res.push(callback(arr[i] , i))
    }

    return res
}

console.log(map(arr, plusone))
console.log(map(arr, plusI))