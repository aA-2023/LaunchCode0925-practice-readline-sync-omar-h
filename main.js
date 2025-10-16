const input = require('readline-sync');

let name = input.question("Hello! What is your name? ");



console.log("Hello, " +  name + "!");

/* let question1 = input.question("Give an example of a primitive data type. Use all lowercase letters. ");
if (question1 === "string" || "number" || "boolean" || "null" || "undefined" || "bigint" || "symbol") {
    console.log("Correct!")
} else console.log("Incorect. Better luck next time!");
 */

let question1 = input.question("Give an example of a primitive data type. ");
let question2 = input.question("Trying to add '32' and 10 results in what output? ");
let question3 = input.question("What modeule, part of node.js, are we using to take these inputs and store them into variables? ");
let question4 = input.questionInt("199-100 equals? Make sure you enter a whole number ");
let question5 = input.question("There are 2 types of type conversion. Which is the one you perform, manually, on purpose? ");


console.log("Primitive data type. You said: " + question1);
console.log("Adding '32' and 10. You said: " + question2);
console.log("The node.js module being used to store inputs right now? You said: " + question3);
console.log("199-100. You said " + question4);
console.log("The type of type conversion you do on purpose. You said: " + question5);
