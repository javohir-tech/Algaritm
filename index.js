const request = async (url) => {
    const response = await fetch(url)
    if (!response.ok) {
        throw new Error(`HTTP xatosi : ${response.status}`)
    }
    return response.json()
}

const getPosts = () => request("https://jsonplaceholder.typicode.com/posts/1")
const getUsers = () => request("https://jsonplaceholder.typicode.com/users/1")

async function getData() {
    try {
        const [posts, users] = await Promise.all([getPosts(), getUsers()])
        console.log(posts, users)
    } catch (error) {
        console.error(error.message)
    }
}

getData()