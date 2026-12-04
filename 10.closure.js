// {a:120,b:230,sum:350}
let add = (a = 0, b = 0) => {
  let sum = a + b;
  return sum;
};
// console.log(add(12, 23)); //
// let sum = add(12, 3); // 15
// console.log(add(120, 230)); //

//! closure
// closure = function + its remembered lexical environment
function outer() {
  var x = "outer var";
  function inner() {
    console.log(x);
  }
  return inner;
}

// const x = outer(); // {x:"outer var"}
// x();
// x();
// x();
// x();

//* private variables
//? closure with variable modification
// counter

// const Counter = () => {
//   let count = 0;

//   const increment = () => {
//     count++;
//     console.log(count);
//   };

//   return increment;
// };
// const counter = Counter(); // {count:2}
// const counter1 = Counter(); // {count:2}

// counter(); // 1
// counter1(); // 1
// counter(); // 2
// counter1(); // 2

//* function factory
const multiply = (factor) => {
  return (number) => {
    return number * factor;
  };
};

//
const multiplyBy5 = multiply(5); // {factor:5}
const multiplyBy10 = multiply(10); // {factor:10}
// console.log(multiplyBy5(10)); // 50
// console.log(multiplyBy5(20)); // 50
// console.log(multiplyBy10(20)); // 200

const Counter = () => {
  let count = 0;

  const increment = () => {
    count++;
    console.log(count);
  };

  const decrement = () => {
    count--;
    console.log(count);
  };

  const reset = () => {
    count = 0;
    console.log(count);
  };

  return {
    increment,
    decrement,
    reset,
  };
  // return increment;
};

const counter = Counter(); // {count:3}
const counter1 = Counter(); // {count:-1}
counter.increment(); // 1
counter.increment(); // 2
counter.increment(); // 3
counter.increment(); // 4
counter.decrement(); // 3
counter.decrement(); // 2
counter.reset();
counter1.decrement();

//todo: createAccount(acc_name , initial_blc)
// deposit , withdraw , blc_inq
