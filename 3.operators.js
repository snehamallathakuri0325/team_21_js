//* Operators
// symbols

//! arithmetic
//? + -  * / %  **
console.log(12 + 3);
let a = 12 + 3;
console.log(a);

console.log(24 - 5);
console.log(13 / 2); //
console.log(13 % 2); //
console.log(2 ** 3);

//? string concatenation
console.log("Hello" + " " + "World");

//! assignment
//? =  += -= *=  , /=
let b = 10;
let c = 2;

b += c; //? b = b + c;
// console.log(b); //12
b += 20; //? b= b+10
// console.log(b); // 32
b -= 10; //? b= b - 10
// console.log(b);

//! comparison
//* returns boolean
//? == , === , < , > ,<= , >= , != , !==

let d = 10;
let e = "10";

// console.log(d == e); // true
// console.log(d === e); // false
// console.log(d != e); // false
// console.log(d !== e); // true
// console.log(12 < 12); // false
// console.log(12 <= 12); // true

// console.log("abc".length < "abcd".length);
//! logical
//* return boolean
//? and (&&) , or ( || ) , not  (!)
//!  AND
//       a          b        result
//     true        true     true
//     true        false    false
//     false       true     false
//     false       false    false

//! OR
//       a          b        result
//     true        true     true
//     true        false    true
//     false       true     true
//     false       false    false

let isAdmin = true;
let isLoggedIn = true;
let isUser = true;

if (!isAdmin) {
  console.log("you are not admin");
}

// console.log(true & true);
if (isAdmin && isLoggedIn) {
  console.log("you can access this resource");
} else {
  console.log("Unauthorized");
}

if (isAdmin || isUser) {
  console.log("you can access this resource");
} else {
  console.log("Unauthorized");
}

//todo: unary
//* increment  => +1
// post & pre
//* decrement  => -1
// post & pre

// let i = 10;
// ++i; // i = i + 1
// console.log(++i); // pre incr  ->  12
// console.log(i++); // post incr -> 12
// console.log(i); // 13
// i++;
// console.log(i--); //14
// console.log(i); // 13

//todo:  ternary
//? condition ? exp_1 : exp_2
let age = 17;
let result = null;

if (age >= 18) {
  // console.log("can vote");
  result = "can vote";
} else {
  // console.log("can not vote");
  result = "can not vote";
}

// age >= 18 ? console.log("can vote") : console.log("can not vote");
let res = age >= 18 ? "can vote" : "can not vote";
let res1 = age >= 18 ? age + 12 : age - 12;
console.log(result, res);
