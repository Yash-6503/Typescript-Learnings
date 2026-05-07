"use strict";
// Program to Learn and work with Data-Types in Typescript
//number datatype -> it accepts both number & decimals
console.log("Number Data-Type");
let age = 25;
console.log("Age : ", age);
let salary = 45000.321;
console.log("Salary : " + salary);
//string datatype -> to accepts strings
console.log("\nString Data-Type");
let Name = "Virat Kohli";
console.log("Name : ", Name);
//boolean datatype -> to accepts booleans like true, false
console.log("\nBoolean Data-Type");
let toggle = false;
console.log("Toggle status : " + toggle);
//Type inference -> automatically detected by Typescript
console.log("\nType Inference Data-Type");
let msg = "Hello how are you?";
console.log("Message : ", msg);
//Arrays -> can hold multiple values
console.log("\nArray Data-Type");
let fruitArray = ["Apple", "Mango", "Banana", "Grapes", "Orange"];
console.log("Fruit Array : ", fruitArray);
//Tuple datatype -> used for fixed number of values
console.log("\nTuple Data-Type");
let userData = ["Rohit Sharma", "rohitsharma264@gmail.com", 9988776655];
console.log("User Data : ", userData);
//Enum datatype -> used for fixed specific values
console.log("\nEnum Data-Type");
var Gender;
(function (Gender) {
    Gender[Gender["Male"] = 0] = "Male";
    Gender[Gender["Female"] = 1] = "Female";
    Gender[Gender["Other"] = 2] = "Other";
})(Gender || (Gender = {}));
console.log("Gender : " + Gender[Gender.Male]);
//any datatype -> it will accept any type of data
console.log("\nAny Data-Type");
let empData;
empData = {
    name: "Sachin Tendulkar",
    email: "sachintendulkar200@gmail.com",
    phone: 9988776655,
    designation: "Cricketer"
};
console.log("Employee Data : ", empData);
