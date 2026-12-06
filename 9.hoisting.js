//* hoisting
//? mechanism of js where variable & function declarations are moved to top of their respective scope,
//? before executing the code

//! var
// var a;
console.log(a); // undefined

var a = 10;
// a = 10;

console.log(a);

//! function declaration

// hoist();

// function hoist() {
//   console.log("hoist");
// }

// hoist();

//! let
//? TDZ -> temporal dead zone
//? time between entering scope & initialization
// console.log(b); //! ReferenceError: Cannot access 'b' before initialization

let b = 12;
console.log(b);

//! const

// console.log(c); //! ReferenceError: Cannot access 'c' before initialization

const c = 34;

//?

function hoist() {
  console.log(d); // undefined
  var d = 23;
  console.log("hoist");
}
// hoist();

//! function expression
// var
// var f = 10;
// f(); // 10()
console.log("e", e);
// e(); //! TypeError: e is not a function // undefined()
var e = () => {
  console.log("var function expression");
};
console.log("e", e);
e();

//? let

//? const

//todo: execution context , execution phases: memory creation & execution
//todo: callstack
