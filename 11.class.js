//* class
let user = {
  name: "John Doe",
  email: "john@gmail.com",
  greet() {
    console.log(`Hello I am ${this.name}`);
  },
};

console.log(user.age); //

// user.greet();

let user1 = {
  name: "Alice Doe",
  email: "alice@gmail.com",
  greet() {
    console.log(`Hello I am ${this.name}`);
  },
};

//! class
class User {
  // define properties
  // name;
  // email;
  #password; //? private property

  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.#password = password;
  }

  greet() {
    console.log(`Hello I am ${this.name}`);
  }
  getPassword() {
    return this.#password;
  }
}

// new
// const john = new User("John Doe", "john@gmail.com", "1234543");
// const alice = new User("Alice Doe", "alice@gmail.com", "1234543");
//  console.log(john.#password); //!Property '#password' is not accessible outside class 'User' because it has a private identifier.
// console.log(john.getPassword());
// john.greet();
// alice.greet();

//* Student(name,email,private password,roll,faculty,batch)
// greet() , getPassword() ,
//! inheritance ->
class Student extends User {
  // roll;
  // faculty;
  // batch;

  constructor(name, email, pass, roll, faculty, batch) {
    super(name, email, pass);
    this.roll = roll;
    this.faculty = faculty;
    this.batch = batch;
  }
}

const student = new Student(
  "Ram",
  "ram@gmail.com",
  "123432",
  "56",
  "BCT",
  "2016",
);

// console.log(student);
// console.log(student.getPassword());
// student.greet();

//todo: createAccount(acc_name , initial_blc)
// deposit , withdraw , blc_inq

//! static method
class MathUtils {
  static add(a, b) {
    return a + b;
  }

  static sub(a, b) {
    return a - b;
  }

  static multiply(a, b) {
    return a * b;
  }
}

// const obj = new MathUtils(120, 34);
// const obj1 = new MathUtils(12, 3);
// console.log(obj.add());
// console.log(obj.sub());

console.log(MathUtils.add(12, 34));
console.log(MathUtils.add(120, 34));
console.log(MathUtils.sub(34, 12));
console.log(MathUtils.multiply(34, 12));

class Parent {
  greet() {
    console.log("Hello parent");
  }
}

class Child extends Parent {
  greet() {
    console.log("hello child");
  }
}

const child = new Child();
// child.greet(); //?

//! getter  & setter

class Circle {
  #radius;

  constructor(r) {
    this.#radius = r;
  }

  get area() {
    return Math.PI * this.#radius * this.#radius;
  }

  set radius(r) {
    this.#radius = r;
  }

  get radius() {
    return this.#radius;
  }
}

const c1 = new Circle(10);
console.log(c1.area);
// c1.setRadius(20);
c1.radius = 20;
console.log(c1.radius);
console.log(c1.area);
