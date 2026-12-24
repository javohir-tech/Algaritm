const myPromise = new Promise((resolve, reject) => {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(json => resolve(json))
        .catch(err => reject(err))
})

myPromise
    .then(res => console.log(res))
    .catch(err => console.log(err)) 