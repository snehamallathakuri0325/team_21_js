//? synchronous programming
// task 1  -> 1s
// task 2 -> 3s
// task 3 -> 1s

//* setTimeout
// setTimeout(callback,time_out,...args)
// console.log("start");
// const timer_id = setTimeout(
//   (a, b, c) => {
//     console.log("task 1", a, b);
//   },
//   3000,
//   12,
//   "abc",
//   234,
// );
// console.log(timer_id);
// clearTimeout(timer_id);
// console.log(timer_id);

// console.log("end");

//* setInterval()
// setInterval(callback,interval)

// console.log("start");

// let i = 0;
// const timer_id = setInterval(() => {
//   console.log(i);
//   if (i == 10) {
//     console.log("time is up");
//     clearInterval(timer_id);
//   }
//   i++;
// }, 100);

// console.log(timer_id);
// console.log("end");

//! callback based async task
// fetch user
// const fetchUser = (callback) => {
//   setTimeout(() => {
//     const user = {
//       _id: 1,
//       name: "John Doe",
//       email: "john@gmail.com",
//     };
//     callback(user);
//   }, 3000);
// };

// console.log("fetching user");
// fetchUser((user) => {
//   console.log("user fetched");
//   console.log(user);
// }); // 3s
// console.log(user);
// console.log("other work");
// fetchUser((user) => {
//   console.log("new user", user);
// }); // 3s

//* callback hell

// 1. fetch user data
// 2. fetch that users all  orders
// 3. fetch detail of first order
// 4. send email

const fetchUser = (callback) => {
  setTimeout(() => {
    const error = true;
    const user = {
      _id: 100,
      name: "John Doe",
      email: "john@gmail.com",
    };
    if (error) {
      callback({ message: "user fetch failed" });
    } else {
      callback(null, user);
    }
  }, 3000);
};

const fetchOrders = (userId, callback) => {
  setTimeout(() => {
    const error = false;
    const orders = [
      {
        _id: 1,
        productId: 1,
        userId: userId,
      },
      {
        _id: 2,
        productId: 10,
        userId: userId,
      },
      {
        _id: 3,
        productId: 15,
        userId: userId,
      },
    ];
    if (error) {
      callback({ message: "orders fetch failed" });
    } else {
      callback(null, orders);
    }
  }, 2000);
};

// fetchOrderDetail
const fetchOrderDetail = (orderId, userId, callback) => {
  setTimeout(() => {
    const error = false;
    const order = {
      _id: orderId,
      product: {
        _id: 1,
        name: "product 1",
        price: 1000,
      },
      userId,
    };
    if (error) {
      callback({ message: "order detail fetch failed" });
    } else {
      callback(null, order);
    }
  }, 2000);
};

const sendEmail = (email, callback) => {
  setTimeout(() => {
    const error = false;
    if (error) {
      callback({ message: "email send failed" });
    } else {
      callback(null, email);
    }
  }, 3000);
};

// callback(error,data)
fetchUser((error, user) => {
  if (error) {
    console.log(error);
    return;
  }
  console.log("user fetched");
  console.log(user);
  fetchOrders(user._id, (error, orders) => {
    if (error) {
      console.log(error);
      return;
    }
    console.log("orders fetched");
    console.log(orders);
    fetchOrderDetail(orders[0]._id, user._id, (error, order) => {
      if (error) {
        console.log(error);
        return;
      }
      console.log("order detail fetched");
      console.log(order);
      sendEmail(user.email, (error, email) => {
        if (error) {
          console.log(error);
          return;
        }
        console.log(`email sent to ${email}`);
      });
    });
  });
});

//* promise
