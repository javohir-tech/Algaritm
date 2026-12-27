const arr = [1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]]
const n = 0

function flat(arr, n) {
    let arguemnt = arr
    let res = []
    for (let i = 0; i < n; i++) {
        res = []
        for (let j = 0; j < arguemnt.length; j++) {
            if (Array.isArray(arguemnt[j])) {
                res.push(...arguemnt[j])
            } else {
                res.push(arguemnt[j])
            }
        }

        arguemnt = res
    }

    return res.length ? res : arguemnt
}

// const res = [1, 2, 3, 4 , [1, 3, 4]]
// console.log(...res)

console.log(
    flat(arr, n)
)