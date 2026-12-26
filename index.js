const start = performance.now()

function fn(...args) {
    const diff = Math.floor(performance.now() - start)
    console.log([{ "t": diff, inputs: [...args] }])
}

function debounce(fn, t) {
    let timer
    return function (...args) {
        clearTimeout(timer)

        timer = setTimeout(() => {

            fn(...args)

        }, t)
    }
}

const log = debounce(fn, 50)
setTimeout(() => {
    log(2)
}, 50)

setTimeout(() => {
    log(3)
}, 75)