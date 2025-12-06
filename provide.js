// "use strict" //بتمنع تعريف المتغير بدون var or let or const
// ee = 5;
// console.log(ee);
//initialize
var z = 5;
//declear
var z;
//object
var x = {
  key: "value",
  obj: {
    age: 22,
  },
  arr: [1],
};
console.log(x.arr);
//array
var arr = [1, "test", [1, 2, 3], true];
console.log(arr[2]);
//const قيمتة لا تتغير اي لا تحاول القيام بعمل reassighn
//alt shif f للفورمات
//باقي القسمة let x = 10 % 8 = 2
var ss = 1.25;
console.log(typeof ss);
let xx = 5;
xx = ++xx;
// xx ++ تساوي xx+1 ///////////////////////////////////////////////////////////////////////////////
console.log(xx);
xx += 9 + 8;
// xx= xx+ 9+ 8  تساوي  xx += 9+ 8
//xx *= 8 + 9
console.log(++xx);
//alt shift downarrow -نسخ السطر لاسفل
// التحرك بالسطر - alt+arrow
//اقف علي السطر ثم control + x
//shift + delete - cut
//اقف علي الكلمة ثم cont+d تغيير كل الكلام الي يشبهة
// /n مسافة او نزول سطر في ""
// لو عاوز دمج بين المتغيرات وااسترنج var s = `${ss} may name`
//slice(0,1,2)
//= assighn value / var z = 10
// == check value
// === check value and type
//الفرق بين if , suitch case هو ان if تقدر تعمل فيها condition ;ike >< - switch just take values
//control+L CLEAR THE TRMINAL // determine lines
// in terminal write node then click tab to open file
//shorthand of if
let age = 21;
if (age > 20) {
  // statement
  console.log("yes");
} else {
  console.log("no");
}
age > 20 ? console.log("yes") : console.log("no");
const flage = age == 19 ? true : {}; // expretion

console.log(flage);
//expresion بترجع قيمة -- statement مش بترجع قيمة
//varible in object called property
const me = {
  name: "mahmoud",
  agee: 30,
  email: "emaira@yahoo.com",
};
//
let { agee } = me;
let ageee = me["agee"];
let ageeee = me.agee;
//
console.log(ageee);
let key = "email"; //قيمتة بتيجي من فرنت اند اي انة غير معروف
let eem = me[key]; //distruct
console.log(eem);
const { name: username } = me; ///تغيير اسم المتغير

console.log(username);
//اضافة لل {}
me.address = "egypt";
me["tall"] = 170;
//التعديل نفس الطريقة
let mm = 18;
const yyy = mm == 3 ? "no" : "yes";
console.log(yyy);

let user = {
  username1: "mahmoud",
  age: 30,
};
user["mahmoud age"] = false;
console.log(user["mahmoud age"]);

console.log(user);
//obj -- (add - update - distruct - delete)
delete user.age;
console.log(user);
console.log(Object.keys(user));

console.log(Object.freeze(user));

console.log(Object.values(user));
//array
let arr1 = [1, 2, 3, 4, 5, 6, 5];
console.log(arr1.indexOf(5));
console.log(arr1.lastIndexOf(5));
//function
function fun(num1, num2 = 10, num3) {
  const var1 = num1 + num2 + num3;
  console.log(var1);
}
fun(1, undefined, 2);

function fun1(data) {
  const { num1, num2, num3 = 4, num4 = 4, num5 } = data;
  const res = num1 + num2 + num3 + num4 + num5;
  console.log(res);
}
fun1({ num1: 5, num5: 2, num2: 8 });

function fun2(data) {
  const { num1 = 0, num2 = 0, num3 = 0, num4 = 0, num5 = 0 } = data;
  const res = num1 + num2 + num3 + num4 + num5;
  return { result: res, message: "hello" };
}
const funRes = fun2({ num1: 5, num5: 2, num2: 8 });
console.log(funRes);

//arrow function
const arrFun = (num1, num2) => num1 + num2;

const resArrFun = arrFun(1, 2);
console.log(resArrFun);
const increment = (num1) => ++num1;
const increment1 = increment(1);
console.log(increment1);
//fun in obj called mwthod - vaiable in obj called property////////////////////////////////////////////
const obj1 = {
  n1: 10,
  n2: 2,
  increment1: function () {
    console.log(this);
    const that = this; //تعريف that
    function inner() {
      console.log({ inner: that });
      const mul = that.n1 * that.n2; //استخدام that
    }
    return this.n1 + this.n2;
  },
};

console.log(obj1.increment1());

//this read obj variable when exist in function and the function exist in obj
//if there is a function in function this can.t reed the previous fun and will read global object
const cc = {
  num9: 10,
  num8: 9,
  fun9: function () {
    console.log({ fun9: this });
    const thatt = this;
    const innner = () => {
      console.log({ new: this });
    }; //here you can use this
    innner();
    function inner() {
      console.log({ nn: thatt }); //here you must identify that
    }
    inner();
  },

  fun10: () => {
    console.log({ fun10: this });
  },
};
cc.fun9();
cc.fun10();

//for loop
const num10 = [1, true, "num", 4, 5, 6, 7, 8, 9];

for (let i = 0; i <= num10.length - 1; i++) {
  // itirator
  if (num10[i] == "num") {
    // break;
    continue;
  }
  console.log(num10[i]); // print values
}
for (let i = num10.length - 1; i > 0; i--) {
  //itirator
  console.log(i); //print index
}
//do while loop

let ii = 0;
do {
  console.log(`i:${ii}`);
  ii++;
} while (ii <= num10.length);

while (ii <= num10.length) {
  console.log(`i:${ii}`);
  ii--;
}

// find
const users = [
  { userName: "user1", age: 20 },
  { userName: "user2", age: 21 },
  { userName: "user3", age: 22 },
  { userName: "user4", age: 23 },
  { userName: "user5", age: 24 },
  { userName: "user6", age: 25 },
  { userName: "user7", age: 26 },
  { userName: "user8", age: 27 },
  { userName: "user9", age: 24 },
];
const findRes = users.find((value, index, obj4) => {
  return value.age == 24;
});
console.log(findRes);
console.log(findRes.userName);
//بستخدمها لو في مثلا ايميل سابق عند التسجيل

//fillter
const filRes = users.filter((values) => {
  //you can
  return values.age == 24;
});
console.log(filRes);

//map
const mapRes = users.map((values) => {
  values.confimEmail = false;
  delete values.age;
  return values;
});
console.log(mapRes);
const numb = [1, 2, 3, 4, 5, 6];
const mabRes1 = numb.map((values) => {
  return values * 10;
});
console.log(mabRes1);

//scope
let global = "global";

{
  console.log(global);
}

//any variable in global scoop or in parent you can access it -- var can access any variable from any scoop
//husting -- exept function
//temporal dead zone - can.t access variable in it

//permitive--non permitive
//stack permitive
//heap non permitive

//nasted obj - obj in obj

const person1 = {
  name: "person1",
  age: 30,
  address: {
    street: "roud",
    area: "nuzha",
  },
};
// const person2 = person1;//shallow copy
// person2.age = 20;
// console.log(person1);
// console.log(person2);

//deepCopy

// const person2 = JSON.stringify(person1);//transfere obj to string
// const person2 = JSON.parse(JSON.stringify(person1)); //transfere obj from string to obj --deep copy
const person2 = structuredClone(person1); //deep copy

console.log(person2);

console.log(typeof person2);

//session 4

//async function - working with promise
function four() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("four");
      resolve(4);
    }, 1000);
  });
}
function five() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("five");
      reject({ err: "stoppingCode" });
    }, 2000);
  });
}
function sex() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("sex");
      resolve(6);
    }, 3000);
  });
}

async function execute() {
  try {
    const fourRes = await four(); //extract resolve value
    console.log(fourRes);
    await five();

    await sex();
  } catch (error) {
    console.log({ error });
  }
}

execute();

//when you want to use reject . don.t use catch but use try-catch -to stop running remain code

//calBackFunction
function one1() {
  setTimeout(() => {
    console.log("print one");
    two2();
  }, 3000);
}
function two2() {
  setTimeout(() => {
    console.log("print two");
    three3();
  }, 1000);
}
function three3() {
  setTimeout(() => {
    console.log("print three");
  }, 2000);
}

one1();
// any thing in queue won.t run in stack before stack will be empty
function one11(fun11) {
  setTimeout(() => {
    console.log("print one1");
    fun11(three33);
  }, 3000);
}

function two22(fun11) {
  setTimeout(() => {
    console.log("print two2");
    fun11(three33);
  }, 1000);
}
function three33() {
  setTimeout(() => {
    console.log("print three3");
  }, 2000);
}
one11(two22);

//promise

function fun11() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Success");
      resolve("Success");
    }, 3000);
  });
}
fun11().then(() => {
  // console.log(value)
});

function fun12(age) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (age > 20) {
        resolve("ok go");
      } else {
        reject("no stop");
      }
    }, 4000);
  });
}
fun12(22)
  .then((value) => {
    console.log(value);
  })
  .catch((err) => {
    console.log(err);
  });

function one() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log({ one: "fun one" });
      resolve(two);
    }, 3000);
  });
}
function two() {
  return new Promise((resolve, regict) => {
    setTimeout(() => {
      console.log({ two: "fun Two" });
      resolve(three);
    }, 2000);
  });
}
function three() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log({ three: "fun three" });
      resolve();
    }, 1000);
  });
}
one().then((fn) => {
  fn().then((fn1) => {
    fn1();
  }); //two
});

//try-catch

//forEach
const arr8 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
arr8.forEach((value) => {
  console.log(Date.now());

  console.log(value);
});
//run array at the same second

// ForOf

const arr9 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
for (const [index, value] of arr9.entries()) {
  console.log({ index, value });
}

//...
//first status
const obj5 = {
  username2: "mahmoud",
  age: 31,
  confirmEmail: "m.emaira@yahoo.com",
};
const { username2, ...restValues } = obj5; //rest values in object
console.log(restValues);

//second status
//copy like structuredClone
//when we make obj in obj -- address second obj will be in heap so it will updated
const obj6 = { name: "mm", age: 33, address: { street: "nuzha" } };
const objCopy = { ...obj6 };
obj6.address.street = "ok";
obj6.name = "nn";

console.log(objCopy);
//third status
function sum2(...nums) {
  //uncountable parametters - اي ان كان العدد الي داخل مثلا يجيب جمعهم
  let sum2 = 0;
  for (let i = 0; i <= nums.length - 1; i++) {
    sum2 = sum2 + nums[i];
  }
  return sum2;
}
const funSum2 = sum2(1, 1, 1, 1, 1, 1);
console.log(funSum2);

//promise.allsettled   --  promise.any     --    promise.all
//promise.allsettled //run in largest time of any function
// promise.any  // return value of fisrt resolve
//promise.all -- any one rejected so unddfied data -- must all resolved to return data
function productDate(price) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (price > 0) {
        resolve("price");
      } else {
        reject("price down");
      }
    }, 2000);
  });
}

function userData(age) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (age > 30) {
        resolve("user");
      } else {
        reject("age below");
      }
    }, 1000);
  });
}

// const res12 = await Promise.any([productDate(0), userData(0)]);
// const res12 = await Promise.any([productDate(1000), userData(33)]).catch((err) => {
//   console.log(err);
// });
// const res12 = await Promise.all([productDate(1000), userData(33)]).catch((err) => {
//   console.log(err);
// });
// console.log({ res12 });

//workshop

// - get control in  version control
//git config --global user.name mahmoud
//git init
//git add test.txt
//git add .
//git status
//git commit
//git log
//git revert
//:x
//git pull

//#region 10
//lexical scope // debend on where variable not where defined
//will see variable in function if not found will see in parant function if not will go to global scope

//clouser


let name="mm"//third
function fun13(){
  let name ="nn"//second
  return function fun14(){
    let name ="qq"//first
    console.log(name);
    
  }
}
const resss = fun13()
resss()

function outer() {
  let count = 0;
  return function inner() {
    count++;
    console.log(count);
  };
}
const outerCall = outer();
outerCall();
outerCall();
//#endregion


// git --version



//cmd 
//git config --global user.name mahmoud
//git config --get user.name
//git config --global user.email mahmoudbackend8@gmail.com
//write in path folder cmd
//git init
//git add assignment2-01117957828.
//git status
//git commit -m "first one"
//git log
//git add .   -  add all files
//git revert and add commit id -- back  undo
//:x
