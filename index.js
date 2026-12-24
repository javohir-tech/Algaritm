function myFunction(){
    setTimeout(()=>{
        console.log(this.name)
    } , 100)
}

const obj = {name : "Javohir"}

myFunction.call(obj)
