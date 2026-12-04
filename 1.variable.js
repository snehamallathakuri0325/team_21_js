//* dynamic typed , interpreted , single threaded language

//* node <file_path>
// ./abc , ../
//? . -> current folder
//? .. -> parent folder

// console.log("Hello world");

// console.log(12);

// console.log(12 + 3);
//
// console.log(15);

// int a;

//* variable declaration methods
//? var , let , const

//! var
var a = 10; //! declaration

// console.log("a"); // a
console.log(a); //10

a = 30; //? re-assignment

console.log(a); // 30

a = "string";
console.log(a);
var a = "hello"; //? re-declaration
console.log(a); //

//! let
let b = 56;

console.log(b);

b = 560; //? re-assignment
console.log(b);

// let b = 12; //! SyntaxError: Identifier 'b' has already been declared

//* const
const c = 30;

console.log(c);

c = 45;
// c = 34; //! TypeError: Assignment to constant variable.
// console.log(c); //

// let c = 34; //! SyntaxError: Identifier 'c' has already been declared

let d;
d = 34;
console.log(d);
var e;
e = 345;
console.log(e);

// const f; //! SyntaxError: Missing initializer in const declaration

//* diff : let const var

//to check diff in git

