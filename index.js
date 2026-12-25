const getPosts = async () =>{
    try {
        const posts = await fetch("https://jsonplaceholder.typicode.com/posts/1")
        return await posts.json()
    } catch (error) {
        return error
    }
}

const getUsers = async () =>{
    try {
        const users = await fetch("https://jsonplaceholder.typicode.com/users/1")
        return await users.json()
    } catch (error) {
        return error
    }
}

async function getData(){
    const [posts , users] = await Promise.all([getPosts() , getUsers()])
    console.log(posts)
    console.log(users)
}

getData()