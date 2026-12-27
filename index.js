function compactObject(obj) {
    if (Array.isArray(obj)) {
        return obj.filter(Boolean).map(compactObject)
    }

    if (typeof obj !== "object" || obj === null) return obj

    return Object.fromEntries(
        Object.entries(obj).filter(([, value]) => value).map(([key, value]) => [key, compactObject(value)])
    )

}

const obj = { "a": null, "b": [false, 1] }
console.log(compactObject(obj))