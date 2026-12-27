function fn(item) {
    return String(item[0])
}

Array.prototype.groupBy = function (fn) {
    const cache = {}

    for (let item of this) {
        const res = fn(item)
        if (!cache[res]) {
            cache[res] = [item]
        } else {
            cache[res].push(item)
        }
    }

    return cache
}

const arr = [
    [1, 2, 3],
    [1, 3, 5],
    [1, 5, 9]
]
console.log(
    arr.groupBy(fn)
)