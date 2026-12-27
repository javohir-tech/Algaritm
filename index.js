function compactObject(obj) {

    if (Array.isArray(obj)) {
        let res = []
        for (let item of obj) {
            if (item) {
                res.push(compactObject(item))
            }
        }
        return res
    } else if (typeof obj === "object" && obj !== null) {
        let res = {}
        for (let item in obj) {
            if (obj[item]) {
                res[item] = compactObject(obj[item])
            }
        }

        return res
    }

    return obj
}

const obj = { "a": null, "b": [false, 1] }
console.log(compactObject(obj))