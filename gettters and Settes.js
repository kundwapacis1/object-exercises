//GETTERS AND SETTERS
class person {
    constructor(first, last){
        this.first = first;
        this.last = last;
    }
    get fullName(){
        return `${this.first} ${this.last}`;
    }
    set fullName(name){
        const [first, last] = name.split(' ');
        this.first = first;
        this.last = last; 
    }
}
const p = new person('alice', 'cooper');
console.log(p.fullName); //Alice Cooper
p.fullName = 'A. Cooper';