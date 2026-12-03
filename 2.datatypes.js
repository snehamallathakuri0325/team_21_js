//* data types

//! primitive
//* number
let a = 123;
let b = 12.34;

//* string
// '' , "" , ``
// let c = 'hello'
let d = "world 2 + 2";

//? template literal -> ``
let e = `hello world ${2 + 2}`;
console.log(d);
console.log(e);

let userName = "John";

let greet = `Good Morning ${userName}`;
console.log(greet); //

//* boolean
let f = true;
let g = false;

//* undefined
//? variable declared but not initialized. -> undefined
let h;

console.log(h);

//* null
let i = null;

//* bigint
console.log(Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER);
const k = 9007199254740991n + 1n;
// console.log(typeof k); //
console.log(9007199254740991n + 2n);
console.log(9007199254740991n + 3n);
console.log(9007199254740991n + 4n);

const bInt = BigInt(10);
console.log(bInt);

//* symbol
const symb1 = Symbol("new id");
const symb2 = Symbol("id");
console.log(symb1 === symb2); //false
console.log(symb1.description);

const id1 = "id";
const id2 = "id";
console.log(id1 === id2); // true

//! non primitive
//* object
//* array
//* function

//? undefined & not defined
// undefined -> data type
let j;
console.log(j);
// not defined -> error
// console.log(k); //

//todo: type conversion
//* implicit
//* explicit
//todo: type coercion
//todo: truthy & falsy values
// falsy values : 0,-0 , '' , false , null , undefined , NaN
// let x = -0;
let x = null;
if (x) {
  console.log("true");
} else {
  console.log("false");
}
