const arr = [0, 10, 20, 30]

function greaterThan10(n) {
    return n > 10
}

function firstIndex(n, i) { return i === 0; }

function filter(arr, callback) {
    const res = []
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i)) {
            res.push(arr[i])
        }
    }

    return res
}

console.log(filter(arr, greaterThan10))
console.log(filter(arr, firstIndex))