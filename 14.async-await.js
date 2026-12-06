//? async/await

// const fetchData = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("hello");
//     }, 3000);
//   });
// };

// console.log(fetchData());

// fetchData().then().catch()

// const fetchData1 = async () => {
//   const data = await fetchData(); //3s
//   console.log(data);
// };

// fetchData1(); //
// console.log("end");

//* async

// const getData1 = () => {
//   return Promise.resolve("Data fetched");
// };

// const getData = async () => {
//   return "data fetched";
// };

// console.log(getData()); //

//* await

const fetchUser = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const error = true;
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

//* try/catch block

// console.log("start");

// const fetchData = async () => {
//   try {
//     const userData = await fetchUser(12); //3s
//     if (userData._id !== 13) {
//       throw new Error("user not found");
//     }
//     console.log(userData);
//   } catch (error) {
//     console.log(error);
//   }
// };

// fetchData(); //

// console.log("end");

const fetchOrders = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const error = true;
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
    }, 4000);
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

//

const fetchData = async () => {
  try {
    //* fetch user
    const user = await fetchUser(120);
    //* fetch orders for user
    const orders = await fetchOrders(user.data._id);
    const detail = await fetchOrderDetail(
      orders.data[0]._id,
      orders.data[0].userId,
    );
    console.log(detail);
  } catch (error) {
    console.log(error);
  }
};

// fetchData();

//todo: Promise.all([user,orders]) //
//todo: Promise.allSettled([]) //
//todo: Promise.race([]) //
//todo: Promise.any() //

const parallel = async () => {
  try {
    const userPromise = fetchUser(101);
    // console.log(userPromise)
    const orderPromise = fetchOrders(101);
    // const [user, order] = await Promise.all([userPromise, orderPromise]);
    // console.log(user, order);
    // const all = await Promise.allSettled([userPromise, orderPromise]);
    // console.log(all);
    // const race = await Promise.race([userPromise, orderPromise]);
    // console.log(race);
    const any = await Promise.any([userPromise, orderPromise]);
    console.log(any);
  } catch (error) {
    console.log(error);
  }
};

parallel();
