class TimeLimitedCache {
    constructor() {
        this.cache = new Map()
    }

    set(key, value, duration) {
        const item = this.cache.get(key)
        const exists = Boolean(item) && item.duration >= Date.now()

        this.cache.set(key, { value, duration: Date.now() + duration })
        return exists
    }

    get(key) {
        const value = this.cache.get(key)
        if (value && value.duration >= Date.now()) {
            return value.value
        }

        return -1
    }

    count() {
        let c = 0
        for (let [_, item] of this.cache.entries()) {
            if (item.duration >= Date.now()) {
                c++
            }
        }

        return c
    }
}


const cache = new TimeLimitedCache()
cache.set(1, 42, 100)
setTimeout(() => {
    console.log(cache.get(1))
}, 50)
setTimeout(() => {

    console.log(
        cache.count()
    )
}, 50);
setTimeout(() => {
    console.log(cache.get(1))
}, 150)