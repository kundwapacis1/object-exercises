let person = {
    name: "alice",
    age: 30,
    city: "new york",
    country: "USA"
}
console.log(person);
person.hobby = "painting";
console.log(person);
person.age = 24;
console.log(person);
delete person.country;
console.log(person);

for (let key in person){
    console.log(key + ":" + person[key])
}