let students = [
    {
        name: "john",
        age:22,
        major: "computer science",
        grade: 95
    },
    {
        name: "emma",
        age:20,
        major: "mathematics",
        grade: 90
    },
    {
        name: "liam",
        age:23,
        major: "physics",
        grade: 85
    },
    {
        name: "olivia",
        age: 21,
        major: "chemistry",
        grade: 89
    }
];
 console.log(" students and their scores:");
 for (let student of students) {
    console.log(`${student.name} scored ${student.grade}`);
 }

 // use filter () to create a new array with students who scored 85 or higher
    let topStudents = students.filter(student => student.grade >= 85);
    console.log("\n Students who scored 85 or higher:");
    console.log (topStudents);


    // use map() to create a list of just the student names
    let studentNames =  students.map(student => student.name);
    console.log("\n List of student names:");
    console.log(studentNames);