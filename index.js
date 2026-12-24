const javohir = { name: "Javohir", balance: 500, history: [] }
const ali = { name: "Ali", balance: 300, history: [] }

function deposit(...amounts) {
    for (const amount of amounts) {
        this.balance += amount
        this.history.push(amount)
    }
    return this.balance
}

console.log(deposit.call(javohir, 100, 50))
const amounts = [10, 20, 30]
console.log(deposit.apply(ali, amounts))
console.log(Math.max(...ali.history))

const depositToAli = deposit.bind(ali)
setTimeout(() => {
    console.log(depositToAli())
}, 100)
const add100ToJavohir = deposit.bind(javohir)
javohir.balance += 100
console.log(add100ToJavohir())

function who() { return this.name }

const a = who.bind(javohir)
const b = a.bind(ali)

console.log(a.call(ali)) // Javohir chunki this javohir obyekti bilan almashtirlip bo'lingan
console.log(b()) // Javohir chunki this javohir obyekti bilan almashtirlip bo'lingan
console.log({ name: "Vali", a }.a()) // Javohir chunki this javohir obyekti bilan almashtirlip bo'lingan