class vehcile{
    constructor(model){
        this.model=model
    }
    power(){
        console.log(this.model+" "+"have more power")
    }
}
class Audi extends vehcile{
    constructor(model,year){
        super(model)
        this.year=year
    }
    speed(){
      console.log(this.model+" "+this.year)  
    }
}
let obj=new Audi("a6",2012)
obj.speed()
obj.power()