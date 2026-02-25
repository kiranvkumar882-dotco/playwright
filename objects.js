let x={
    firstName:"Kiran",
    lastName:"Karthik",
    fullName:function(){
        console.log(this.firstName+this.lastName)
    }
}
x.fullName()
console.log(x)
console.log(x.firstName)

let student={
    id:101,
    name:"virat",
    details:function(){
        console.log(this.id+this.name)

    }
}
student.details()
console.log(student)
console.log(student.id)