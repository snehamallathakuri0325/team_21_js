//! function
//* reusable block of code

// function keyword

//* function declaration
//? syntax

// function function_name() {
// function body
// }

//* function call / invocation
// function_name()

// function greet() {
//   console.log("Hello world");
// }

// //* function call / invocation
// greet(); //
// greet(); //
// greet(); //
// greet(); //

// //* function with input
// //? parameter & argument
// function greet(user) {
//   console.log("Hello", user);
// }

// greet("john"); //
// greet("Ram"); //

// //* function with default parameter
// function greet(user = "Guest") {
//   console.log("Hello", user);
// }

// greet("john"); //
// greet("Ram"); //
// greet(); //

//* function with return type
// function greet(user = "Guest") {
//   let message = "Hello" + " " + user;
//   return message;
// }

// let message = greet("john"); //
// console.log(message);
// let x = greet("Ram"); //
// console.log(x);
// const y = greet(); //
// console.log(y);
// message = "jsbf";

// function add(a = 0, b = 0) {
//   const sum = a + b;
//   return sum;
// }

// const res = add(12, 4);
// const res = add(12);
// console.log(res);
// let x = 12 + 3;
// console.log(x);
// console.log(12 + 3);
// console.log(add());

//{firstName:'John' , lastName:'Doe'}
//* getFullName(user)  => fullName

// let user = { firstName: "John", lastName: "Doe" };

// function getFullName(user) {
//   const full_name = user.firstName + " " + user.lastName;
//   return full_name;
// }

// console.log(getFullName(user)); // John Doe
// console.log(getFullName({ firstName: "Hari", lastName: "Adhikari" })); // John Doe

//todo:  isEven(num) => boolean
// function isEven(num) {
// if (num % 2 === 0) {
//   return true;
// } else {
//   return false;
// }
// }

// function add(a, b) {
//   const sum = a + b;
//   return sum;
// }

// function add(a, b) {
//   return a + b;
// }

// console.log(add(12, 3));

// function isEven(num) {
//   return num % 2 === 0;
// }

// console.log(isEven(12));
// console.log(isEven(13));

//! function expression
// let x = 23;
// console.log(x);
// let add = function (a, b) {
//   return a + b;
// };

// console.log(add(12, 7));

const isEven = function (num) {
  return num % 2 === 0;
};
console.log(isEven(23));

var isOdd = function (num) {
  return num % 2 !== 0;
};

// let x = 45;
// x = 456;

//! arrow function
const sub = (a, b) => {
  return a - b;
};
console.log(sub(12, 2));

let user = { firstName: "John", lastName: "Doe" };

const getFullName = (user) => {
  return user.firstName + " " + user.lastName;
};
// console.log(getFullName(user));

//! callback function

const parent = (callback) => {
  console.log("parent");
  const res = callback(12, 34);
  console.log("result:", res);
};

const child = (a, b) => {
  console.log("child", a, b);
  return a + b;
};

parent(child);
parent((a, b) => {
  console.log(a, b);
});
// parent(child());

// parent(() => {
//   console.log("child");
//   return 1234;
// });

function calculate(a, b, operation) {
  const result = operation(a, b);
  console.log("Result is:", result);
}

// const add = (x, y) => {
//   return x + y;
// };

const add = (x, y) => x + y;
console.log("add", add(12, 5));
add(12, 45); //

calculate(12, 3, add);
// calculate(12, 3, (x, y) => {
//   return x - y;
// });

// calculate(12, 3, (x, y) => x - y);
//todo: calculateTotalPrice(price,operation)
// 1200 , festiveDiscount(price) -> 15%
// 1200 , studentDiscount(price) -> 10%

const calculateTotalPrice = (price, operation) => {
  const total = operation(price);
  console.log("Total payable amount:", total);
};

const festiveDiscount = (price) => {
  return price - price * 0.15;
};

calculateTotalPrice(1000, festiveDiscount);
// calculateTotalPrice(1500, festiveDiscount);

//todo: higher order function
//* hof ->

const outer = () => {
  console.log("outer");
  const inner = () => {
    console.log("inner");
    return 100;
  };
  return inner;
};

const inner = outer();
// inner(); //
// inner(); //
// inner(); //

//*  IIFE -> immediately invoked function expression
// ((a, b) => {
//   console.log("IIFE", a, b);
// })(12, 34);

// (function () {
//   console.log("IIFE");
// })();

//* generator function ->
// function* counter() {
//   console.log("A");
//   yield 1;
//   console.log("B");
//   yield 2;
//   console.log("C");
//   yield 3;
//   console.log("D");
//   yield 4;
// }

function* counter() {
  let i = 1;
  while (true) {
    yield i;
    i++;
  }
}

const counter1 = counter();
const counter2 = counter();
console.log(counter1);
console.log(counter1.next());
console.log(counter1.next());
console.log(counter1.next());
console.log(counter1.next());
console.log(counter1.next());
// console.log(counter1.next());
// console.log(counter1.next());
// console.log(counter1.next());
// console.log(counter1.next());

const formatTime = (seconds) => {
  //* total hours
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const totalSeconds = seconds % 60;
  //
  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${totalSeconds.toString().padStart(2, "0")}`;
};

console.log(formatTime(3665)); // => HH:MM:SS -> 01:01:05
console.log(formatTime(3900)); //
console.log(formatTime(60)); //
