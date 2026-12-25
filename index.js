const bool = true

const prom1 = new Promise((res, rej) => {
    if (false) res("bajarildi")
    else rej("bajarilmadi!!!")
})

const prom2 = new Promise((res, rej) => {
    if (bool) res("bajarildi eeeeeee")
    else rej("bajarilmadi!!!")
})

const prom3 = new Promise((res, rej) => {
    if (bool) res("bajarildi")
    else rej("bajarilmadi!!!")
})

const resArray = Promise.race([prom1, prom2, prom3])

resArray
    .then(data => console.log(data))
    .catch(err => console.log(err))