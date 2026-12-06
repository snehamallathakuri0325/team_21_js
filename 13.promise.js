//! promise
//* object represents eventual completion or failure of an async task

// states
// 1. pending : result -> undefined
// 2. fulfilled : result -> data
// 3. rejected : result -> error/reason

//* creating promise
// const promise = new Promise(executor);
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const error = false;
    //
    if (error) {
      reject({ message: "promise rejected" });
    } else {
      resolve({ message: "promise fulfilled" });
    }
  }, 3000);
});

// console.log(promise);

//* handling promise
// promise
//   .then((result) => {
//     console.log("then");
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log("catch");
//     console.log(error);
//   })
//   .finally(() => {
//     console.log("finally");
//   });

const promiseFunction = () => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      const error = false;
      //
      if (error) {
        reject({ message: "promise rejected" });
      } else {
        resolve({ message: "promise fulfilled" });
      }
    }, 3000);
  });

  return promise;
};

// const p = promiseFunction();
// promiseFunction()
//   .then(() => {
//     console.log("then");
//   })
//   .catch(() => {
//     console.log("catch");
//   });

const fetchUser = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const error = false;
      const user = {
        _id: userId,
        name: "John Doe",
        email: "john@gmail.com",
      };

      if (error) {
        reject({ message: "user fetch failed" });
      } else {
        resolve({ message: "user fetched", data: user });
      }
    }, 3000);
  });
};

//! handling promise
// fetchUser(101)
//   .then((user) => {
//     console.log(user);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

const fetchOrders = (userId) => {
  return new Promise((resolve, reject) => {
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
        reject({ message: "orders fetch failed" });
      } else {
        resolve({ message: "orders fetched", data: orders });
      }
    }, 2000);
  });
};

const fetchOrderDetail = (orderId, userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const error = false;
      const order = {
        _id: orderId,
        product: {
          _id: 1,
          name: "product 1",
          price: 1000,
        },
        user: {
          _id: userId,
          name: "John Doe",
          email: "john@gmail.com",
        },
      };

      if (error) {
        reject({ message: "order detail fetch failed" });
      } else {
        resolve({ message: "order fetched", data: order });
      }
    }, 2000);
  });
};

//! promise chain
fetchUser(101)
  .then((user) => {
    console.log(user);
    return fetchOrders(user.data._id);
  })
  .then((orders) => {
    console.log(orders);
    return fetchOrderDetail(orders.data[0]._id, orders.data[0].userId);
  })
  .then((order) => {
    console.log(order);
  })
  .catch((error) => {
    console.log(error);
  });
