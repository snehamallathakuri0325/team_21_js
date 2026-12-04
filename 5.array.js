//* array/list
// value -> element
// position -> index -> start form 0

// 1-10

//? array constructor
const arr = new Array(2, 3, 4, 56);

//? array literal  -> []
let numbers = [23, 12, 4, 56, 23];

// console.log(arr, numbers);

//* accessing array elements
// bracket notation
const f_ele = numbers[0];
// console.log(f_ele);
// console.log(numbers[3]);

//* adding new element
//! form end index
//?array_name.push() -> add new element -> form last index
numbers.push(24, 45, 67);

//! from start index
//? arr_name.unshift()
numbers.unshift(87);

//* removing element
//! form end index
//? arr_name.pop()  -> remove + return last element from array.

// const last = numbers.pop();
// console.log(last);

//! form start
//? array_name.shift()

// console.log(numbers);
// const first = numbers.shift();
// console.log(first);

//* reassign element
numbers[2] = 2;

//* length  -
//? array_name.length

// numbers.push(123);
// numbers.push(145);
let last_ele = numbers[numbers.length - 1];

// console.log(last_ele);
// console.log(numbers);

const users = [
  {
    name: "John Doe",
    email: "john@gmail.com",
    password: "1234567",
  },
  {
    name: "Alice Doe",
    email: "alice@gmail.com",
    password: "1234567",
  },
];

//! dot notation
// console.log(users[1].email); // alice@gmail.com
//! bracket notation
// console.log(users[1]["name"]); // Alice Doe

//? includes -> return boolean
// console.log(numbers.includes(10));
// console.log(numbers.includes(23));

//? indexOf
// console.log(numbers.indexOf(23));
// console.log(numbers.indexOf(10)); //

// //? lastIndexOf
// console.log(numbers.lastIndexOf(23));
// console.log(numbers.lastIndexOf(12));

//todo: slice , splice

//* slice
// const num = [12, 45, 65, 78, 65, 67];
// const a = num.slice(1, 4);
// console.log(a);

//* splice
// array_name.splice(start_index,delete_count,ele1,ele2...elen)

// console.log(num);

// const b = num.splice(2, 2, 10, 11, 34);
// const b = num.splice(2, 0, 10, 11, 34);

// console.log(b);
// console.log(num);

//* destructuring
// let user = {
//   name: "John Doe",
//   email: "john@gmail.com",
//   password: "1234456787",
//   age: 28,
// };

let user1 = {
  name: "Alice Doe",
  email: "alice@gmail.com",
  password: "1234000087",
  age: 25,
};
// let userName = user.name;
// let userEmail = user.email;
// let { name, email, password = "" } = user;
// console.log(name, email, password);

//! renaming
let { name: userName, email: userEmail, password: userPassword } = user1;
console.log(userName);

//? Array
const num = [12, 45, 65];
let [x, , y, z = 23] = num;

// let [x, y, z] = num;
console.log(x, y, z);

//* spread operator
//? ... ->
// console.log(...num);

let u = {
  name: "John Doe",
  email: "john@gmail.com",
  password: "1234456787",
  age: 34,
};

let u1 = {
  ...u,
  ...user1,
  age: 28,
};
// console.log(u1);

let arr1 = [1, ...num, 10];

// console.log(arr1);
// let a1 = [1, 2, 3, 4];
// let a2 = [1, 2, 4, 5];
// let a3 = [...a1, ...a2];
// console.log(a3);

//* rest operator
//? ...

// let { age, ...rest } = u;
let { age, email, name, password, ...others } = u;
console.log(others);

//
let a1 = [1, 2, 4, 5];
let [a, ...b] = a1;
console.log(b);
