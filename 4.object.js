//* object
// user ->
let userName = "john doe";
let userEmail = "john@gmail.com";
let userPassword = "12347";

//* creating object

//? 1.  object constructor / new keyword
let obj = new Object();

//? 2. object literal  / {}
let user = {
  name: "John Doe",
  email: "john@gmail.com",
  password: "1234456787",
  age: 28,
};
let user1 = {
  name: "John Doe",
  email: "john@gmail.com",
  password: "1234456787",
  age: 28,
};
console.log(user, obj);

console.log(user.name);
//* accessing object properties

//? dot notation
console.log(user.name);
let email = user.email;
console.log(email);

//? bracket notation  -> []
console.log(user["password"]);
let password = user["password"];
// console.log(password);

//* adding new property
//? dot
user.id = 101;

//? bracket
user["isAdmin"] = false;

//* modify property
//? dot
user.password = "new_password";
//? bracket
// console.log(user);

//! delete property
delete user.isAdmin;

// console.log(user);

// dynamic key
let keyToRead = "email";
console.log(user.keyToRead); //
// console.log(user[keyToRead]); // user["email"]

keyToRead = "password";

console.log(user.keyToRead); //
// console.log(user[keyToRead]); // user["password"]

//* destructuring
//* spread operator
//* rest operator

let u = {
  name: "John Doe",
  email: "john@gmail.com",
  password: "1234456787",
  age: 28,
};

//* object methods
const keys = Object.keys(u);
console.log(keys);

const values = Object.values(u);
console.log(values);

const entries = Object.entries(u);
console.log(entries);

const e = [
  ["name", "John Doe"],
  ["email", "john@gmail.com"],
  ["password", "1234456787"],
  ["age", 28],
];

let o = Object.fromEntries(e);
console.log(o);
