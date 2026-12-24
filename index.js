async function createUser(token) {
    try {
        const response = await fetch("/api/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({ name: "javohir" })
        })

        if(!response.ok){
            throw new Error(`Server Xatosi :  ${response.status}`)
        }
        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.log(error.message)
    }
}