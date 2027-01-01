const person: [number, string] = [22, "Suvonov"];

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
