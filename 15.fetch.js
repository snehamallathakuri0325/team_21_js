//* call stack
//* event loop

//?
//? 1. call stack
//? 2. web apis : timer:setTimeout , setInterval , promises , fetch , DOM events, geo location
//? 3. callback queue
//   macro task queue : 2
//   microtask queue : 2
//? 4. event loop

// const timer_id = setTimeout(() => {
//   console.log("task 1");
// }, 3000);

// console.log("A");
// setTimeout(() => {
//   console.log("B");
// }, 0);
// console.log("C");

// console.log("A");
// setTimeout(() => {
//   console.log("B");
// }, 0);
// Promise.resolve().then(() => {
//   console.log("c");
// });
// console.log("D");

console.log("A");

setTimeout(() => {
  console.log("B");
  Promise.resolve().then(() => {
    console.log("c");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("D");
});

console.log("E");
