//Variable Declaration
const name = "Lasantha";    
let age = 25;               
let height = 70;            
let isStudent = true;  

// Type casting (number -> string)
let ageStr = String(age);
let heightStr = String(height);

// Concatenation  
let message1 = "Hello, my name is " + name +
". I am " + ageStr + " years old, " +
heightStr + " inches tall, and it is " +
isStudent + " that I am a learner.";

console.log(message1);

// Concatenation using ${ }  
let message2 = `Hello, my name is ${name}. I am ${age} years old, ${height} inches tall, and it is ${isStudent} that I am a learner.`;

console.log(message2);