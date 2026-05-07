// Program to Learn and work with Data-Types in Typescript

//number datatype -> it accepts both number & decimals
console.log("Number Data-Type");
let age : number = 25;
console.log("Age : ",age);

let salary : number = 45000.321;
console.log("Salary : "+salary);

//string datatype -> to accepts strings
console.log("\nString Data-Type");
let Name : string = "Virat Kohli";
console.log("Name : ",Name);

//boolean datatype -> to accepts booleans like true, false
console.log("\nBoolean Data-Type");
let toggle : boolean = false;
console.log("Toggle status : "+toggle);

//Type inference -> automatically detected by Typescript
console.log("\nType Inference Data-Type");
let msg = "Hello how are you?";
console.log("Message : ",msg);

//Arrays -> can hold multiple values
console.log("\nArray Data-Type");
let fruitArray : string[] = ["Apple", "Mango", "Banana", "Grapes", "Orange"];
console.log("Fruit Array : ",fruitArray);

//Tuple datatype -> used for fixed number of values
console.log("\nTuple Data-Type");
let userData : [String, string, number] = ["Rohit Sharma","rohitsharma264@gmail.com",9988776655];
console.log("User Data : ",userData);

//Enum datatype -> used for fixed specific values
console.log("\nEnum Data-Type");
enum Gender {
    Male,
    Female,
    Other
}
console.log("Gender : "+Gender[Gender.Male]);

//any datatype -> it will accept any type of data
console.log("\nAny Data-Type");
let empData : any;
empData = {
    name : "Sachin Tendulkar",
    email : "sachintendulkar200@gmail.com",
    phone : 9988776655,
    designation : "Cricketer"
}
console.log("Employee Data : ",empData);

//unknown datatype -> better/safer than any 
let sentence : unknown = "Hello I am a Developer!!!";

/*Ouput:
Number Data-Type
Age :  25
Salary : 45000.321

String Data-Type
Name :  Virat Kohli

Boolean Data-Type
Toggle status : false

Type Inference Data-Type
Message :  Hello how are you?

Array Data-Type
Fruit Array :  [ 'Apple', 'Mango', 'Banana', 'Grapes', 'Orange' ]

Tuple Data-Type
User Data :  [ 'Rohit Sharma', 'rohitsharma264@gmail.com', 9988776655 ]

Enum Data-Type
Gender : Male

Any Data-Type
Employee Data :  {
  name: 'Sachin Tendulkar',
  email: 'sachintendulkar200@gmail.com',
  phone: 9988776655,
  designation: 'Cricketer'
}
*/