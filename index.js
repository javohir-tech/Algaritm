function join(arr1, arr2) {
    const obj = {}

    for (let item of arr1) {
        obj[item.id] = item
    }

    for (let item of arr2) {
        if (obj[item.id]) {
            obj[item.id] = { ...obj[item.id], ...item }
        }else{
            obj[item.id] = item
        }
    }

    return Object.values(obj)
}
const arr1 = [
    { "id": 1, "x": 2, "y": 3 },
    { "id": 2, "x": 3, "y": 6 }
]
const arr2 = [
    { "id": 2, "x": 10, "y": 20 },
    { "id": 3, "x": 0, "y": 0 }
]
console.log(join(arr1, arr2))