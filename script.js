// Changing Case

var userName = prompt("Enter your name");


var upper = userName.toUpperCase();
console.log("Upper Case:", upper);


var lower = userName.toLowerCase();
console.log("Lower Case:", lower);



// String Length

var message = prompt("Enter any sentence");

var length = message.length;

console.log("Total characters:", length);




// slice
var text = "JavaScript is amazing";


var part1 = text.slice(0,10);

var part2 = text.slice(14,21);

console.log("First part:", part1);
console.log("Second part:", part2);



// String

var sentence = "I am learning JavaScript";

var position = sentence.indexOf("JavaScript");

console.log("JavaScript found at index:", position);




//character

var word = "Programming";

var letter = word.charAt(4);

console.log("Character at index 4:", letter);





// Replace character

var line = "I like cats";

var newLine = line.replace("cats","dogs");

console.log("After replace:", newLine);