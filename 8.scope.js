//* scope

//! global scope
// let x = 1000;
let global_let = "global let";
var global_var = "global var";
const global_const = "global const";
// let block_let = "100";

// console.log(global_const, global_let, global_var);
//! block scope
// {}
if (true) {
  var block_var = "block var";
  let block_let = "block let";
  const block_const = "block const";

  console.log("--------block-------");
  //   console.log(global_const, global_let, global_var);
  //   global_var = 100;

  //   console.log(block_var, block_let, block_const);
}
// console.log(block_let); //! ReferenceError: block_let is not defined
// console.log(block_const); //! ReferenceError: block_const is not defined
// console.log(block_var);

//! function scope
// function scope() {
//   var function_var = "function var";
//   let function_let = "function let";
//   const function_const = "function const";
//   console.log("--------function-------");
//   //   console.log(global_const, global_let, global_var);
//   //   console.log(block_var); //
//   //   console.log(function_const, function_let, function_var);
// }

// scope();
// console.log(function_let);
// console.log(function_const);
// console.log(function_var);

//! lexical scope
// function parent() {
//   let x = 10;
//   console.log(x);
//   //   console.log(y);
//   function child() {
//     let y = 20;
//     console.log(x);
//     console.log(y);
//   }

//   child();
// }

// parent();

// let x = 1000;

// if (true) {
//   let x = 30;
//   if (true) {
//     // let x = 30;
//     console.log(x); // 30
//     x = 40;
//   }
//   console.log(x); // 40
// }
// console.log(x);

//* scope chain
let x = 1000;

function parent() {
  //   let x = 10;
  console.log(x);
  //   console.log(y);
  function child() {
    let y = 20;
    // let x = 200;
    console.log(x);
    // console.log(y);

    function a() {
      //   let x = 20;
      console.log(x);
    }
    a();
  }

  child();
}

parent();
