//CONSTRUCTOR FUNCTION AND PROTOTYPES

//CONSTRUCTOR FUNCTION
function Person(name, age){
    this.name = name;
    this.age = age;
}
person.prototype.greet = function(){
    console.log(`Hi, I'm ${this.name}`);
};
const p = new Person('alice', 30);
p.greet();