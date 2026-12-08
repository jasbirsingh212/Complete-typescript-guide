class Vehicle1 {
  // color: string = 'red';

  // constructor(color: string){
  //     this.color = color;
  // }

  //This is same as above constructor
  constructor(public color: string) {}

  drive(): void {
    console.log("hmmmmmmmm.....");
  }

  public honk(): void {
    console.log("tee tee");
  }

  private indicator(): void {
    console.log("Turn on indicators");
  }

  protected brake(): void {
    console.log("Applied Braking .....");
  }
}

class Car extends Vehicle1 {

    //child class requires "super" method call to call parent class constructor
    constructor(public wheels: number, color: string){
        super(color);
    }

  drive(): void {
    console.log("vroom");
    this.brake();
  }
}

const vehicle1 = new Vehicle1("Blue");
// vehicle1.drive();
// vehicle1.honk();
console.log(vehicle1.color);

//const car = new Car("orange");
const car = new Car(4, "orange");
car.drive();

//Modifiers with classes: Public, Private, Protected
//default modifier: Public

//This will give an error: indicator' is private and only accessible within class 'Vehicle1'
//car.indicator();

//This will give an error: 'brake' is protected and only accessible within class 'Vehicle1'
//car.brake();
