let user = { name: "Josh", address: { country: "Uzb", city: "Tashkent" } };

const { name, address: { country, city } } = user
console.log(name)
console.log(country)
console.log(city)
