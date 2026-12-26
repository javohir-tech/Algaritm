function isEmpty(obj) {
    if (Array.isArray(obj) && obj.length !== 0) {
        return false
    } else if (typeof obj === "object" && obj !== null && Object.keys(obj).length !== 0) {
        return false
    }

    return true
}

const obj = [null, false, 0]

console.log(isEmpty(obj))