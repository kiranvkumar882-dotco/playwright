class sample_class{
    id=100
    get location(){ // get is used to retrieve values
        return "test"
        
    }
    constructor(firstName,lastName){
        this.firstName=firstName
        this.lastName=lastName
    }
    fullname(){
        console.log(this.firstName+this.lastName)

    }
    
}
let obj=new sample_class("kiran","VK")
obj.fullname()
console.log(obj.location)
console.log(obj.id)