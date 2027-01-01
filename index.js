"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const person = [22, "Suvonov"];
person.push("Javohir");
let last;
for (let i = 0; i < person.length; i++) {
    if (i == person.length - 1) {
        last = person[i];
    }
}
if (typeof last === "string") {
    console.log(last.toUpperCase());
}
//# sourceMappingURL=index.js.map