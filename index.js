function expect(n) {
    return {
        toBe: (val) => {
            if (val === n) return true
            else throw new Error("Not Equal")
        },
        notToBe: (val) => {
            if (val !== n) return true
            else throw new Error("Equal")
        }
    }
}
console.log(expect(5).toBe(5))
// console.log(expect(5).toBe(null))
console.log(expect(5).notToBe(null))