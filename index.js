const result = []

const fn = (x) => x * 2
const t = 35
const args = [4]
const cancelTimeMs = 190

const start = performance.now()

function log(...args) {
    const diff = Math.floor(performance.now() - start)
    result.push({ "time": diff, "returned": fn(...args) })
}


function cancellable(fn, args, t) {
    fn(...args)
    const timer = setInterval(() => fn(...args), t)

    return function () {
        clearInterval(timer)
    }
}

const cancelFn = cancellable(log, args, t)

setTimeout(cancelFn, cancelTimeMs)


setTimeout(() => {
    console.log(result);
}, cancelTimeMs + t + 15)