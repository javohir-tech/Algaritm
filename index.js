function promiseAll(functions) {
    return new Promise((resolve, reject) => {
        const result = []
        let bajarildi = 0
        functions.forEach((item, index) => {
            item().then(res => {
                result[index] = res
                bajarildi++
                if (bajarildi === functions.length) {
                    resolve(result)
                }
            }
            ).catch(() => reject("Error"))
        });
    })
}


const functions = [
    () => new Promise(resolve => setTimeout(() => resolve(4), 50)),
    () => new Promise(resolve => setTimeout(() => resolve(10), 150)),
    () => new Promise(resolve => setTimeout(() => resolve(16), 100))
]

promiseAll(functions).then(res => console.log(res)).catch(err => console.log(err))
