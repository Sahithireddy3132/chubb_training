function printMessage() {
    console.log("This is a function with its own scope");
}   
printMessage();
console.log("Outside the function");
let message = "This is outside the function";
console.log(message);
