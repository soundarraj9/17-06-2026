// Real-Time Employee Portal Task
// =====================================

// Scenario:
// You are developing a simple Employee Portal.


var employee_name = "Soundarraj VP";
let employee_age = 22;
const company_name = "Stackly";

console.log("Employee Name :", employee_name);
console.log("Employee Age :", employee_age);
console.log("Company Name :", company_name);



// Show a popup message:

alert("Welcome to Employee Portal")


// Ask the employee:

let task_result = confirm("Have you completed today's task?")
console.log("Have you completed today's task?", task_result)


// Ask the employee name using prompt()

var user_name = prompt("Enter your name:")

console.log("Welcome", user_name);
document.writeln("Welcome ",user_name);


console.warn("Task submitted successfully.")

console.error("Task submission failed.")


// Update employee age after promotion

employee_age = 24;

console.log("After promotion employee Age :", employee_age);