//* control flow

//! control statements

//? conditionals
// const score = 40;
//* if
// if (score >= 50) {
//   console.log("pass");
// }

//* if-else
// if (score >= 50) {
//   console.log("pass");
// } else {
//   console.log("fail");
// }

//* else-if ladder
const score = 39;

if (score >= 90) {
  console.log("A+");
} else if (score >= 80) {
  console.log("A");
} else if (score >= 70) {
  console.log("B+");
} else if (score >= 60) {
  console.log("B");
} else if (score >= 50) {
  console.log("C+");
} else if (score >= 40) {
  console.log("C");
} else {
  console.log("fail");
}

//* switch-case
let day = 8;
switch (day) {
  case 1: {
    console.log("Sunday");

    break;
  }
  case 2: {
    console.log("Monday");
    break;
  }
  case 3: {
    console.log("Tuesday");
    break;
  }
  case 4: {
    console.log("Wednesday");
    break;
  }
  case 5: {
    console.log("Thursday");
    break;
  }
  case 6: {
    console.log("Friday");
    break;
  }
  case 7: {
    console.log("Saturday");
    break;
  }
  default: {
    console.log("Invalid day.Enter day between 1-7");
  }
}

//? loops

//* do while
console.log("----do while---");

let i = 11;
do {
  console.log(i);
  i++;
} while (i <= 10);

//* while
console.log("----while---");
let j = 11;
while (j <= 10) {
  console.log(j);
  j++;
}

// * for loop
console.log("-----for-----");
// for (let i = 1; i <= 10; i++) {
//   //loop
//   console.log(i);
// }
// console.log("-----for-----");
// for (let i = 10; i > 0; i--) {
//   //loop
//   console.log(i);
// }

//? jump / branching keywords
//* break , continue , return

//* break
// for (let i = 1; i <= 10; i++) {
//   if (i === 5) {
//     break;
//   }
//   console.log(i);
// }

//* continue
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 !== 0) {
//     continue;
//   }
//   console.log(i);
// }

//* for-of , for-in

const numbers = [45, 67, 5, 69, 49];

// for (let i = 0; i <= numbers.length - 1; i++) {
//   console.log(numbers[i]);
// }

for (let value of numbers) {
  console.log(value);
}

for (let key in numbers) {
  console.log(key, numbers[key]);
}

let x = "Hello World";

for (let value of x) {
  console.log(value);
}

//* object
let user = {
  name: "john doe",
  email: "john@gmail.com",
  password: "1234567",
};

for (let key in user) {
  console.log(key, user[key]);
}
