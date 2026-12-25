const functions = [x => x + 1, x => x * x, x => 2 * x]

function compose(functions) {
    let res 
    return function (x) {
        res = x
        for(let func of functions.reverse()){
            res = func(res)
        }

        return res
    }
}

const fn = compose(functions)
console.log(fn(4))