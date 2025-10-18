class person {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    greet(){
        return `Hello, I'm ${this.name}`;
    }
}
const p = new person('Bob',28);
console.log(p.greet());

// STATIC
class MathUtil {
    static add(a, b) 
    {return a + b;}
}
console.log(MathUtil.add(2,3));