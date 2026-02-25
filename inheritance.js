class Animal{
    constructor (name){
        this.name=name
    }
    speak() {
        console.log(this.name+" "+ "makes sound")
    }

}

class Pet extends Animal{
    constructor(name,breed){
        super(name)
        this.breed=breed
        
        
    }
    bark(){
      console.log(this.name+this.breed)  
    }
}
let obj=new Pet("dog","lab")
obj.bark()
obj.speak()