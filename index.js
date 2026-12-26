function chunk(arr, size) {
    const result = []
    while (arr.length !== 0) {
        result.push(arr.splice(0, size))
    }

    return result
}

arr = [1,9,6,3,2], size = 3

console.log(chunk(arr , size))