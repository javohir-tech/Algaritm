let callCount = 0

function sum(a, b) {
    callCount += 1
    return a + b
}

const faktorial = (n) => (n <= 1) ? 1 : (n * faktorial(n - 1));

function memoize(fn) {
    const map = new Map()

    return function (...args) {
        const strRes = [...args].join()
        if (!map.has(strRes)) {
            const res = fn(...args)
            map.set(strRes, res)
            return res
        } else {
            return map.get(strRes)
        }
    }
}


const memoizeFn = memoize(sum)
console.log(memoizeFn(2, 2))
console.log(memoizeFn(2, 2))
console.log(callCount)
console.log(memoizeFn(1, 2))
console.log(callCount)
