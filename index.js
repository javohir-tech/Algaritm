async function addTwoPromises(promise1, promise2) {
    const [res1, res2] = await Promise.all([promise1, promise2])
    return res1 + res2
}

const promise1 = new Promise(resolve => setTimeout(() => resolve(2), 20))
const promise2 = new Promise(resolve => setTimeout(() => resolve(5), 60))

addTwoPromises(promise1, promise2)          