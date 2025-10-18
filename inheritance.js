// INHERITANCE
class Animal {
    constructor(name){
        this.name = name;
    }
    speak(){
        console.log(`${this.name} makes a sound`);
    }
}
class Dog extends Animal {
    constructor(name, breed){
        super(name); //call parent constructor
        this.breed= breed;
    }
    speak(){
        console.log(`${this.name} barks.`);
    }
}
const d = new Dog('Rex', 'Beagle');
d.speak(); //Rex barks