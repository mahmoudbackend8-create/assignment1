//#region 1
let x = "123";
let y = Number(x) + 7;
console.log(y);

//#endregion
//#region 2
//wrong
let str = 0;
console.log(Boolean(str));
if (str == false) {
  console.log("invalid");
}

//right
function qq(x) {
  if (!x) {
    return "invaild";
  } else {
    return x;
  }
}
console.log(qq(1));

//#endregion
//#region 3
const arr11 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < arr11.length - 1; i += 2) {
  console.log(arr11[i]);
}
//#endregion
//#region 4
let arr1 = [1, 2, 3, 4, 5];
// console.log(arr1.filter());
//#endregion
//#region 5

let arr2 = [1, 2, 3];
let arr7 = [4, 5, 6];
arr2.push(arr7);
let merge = [arr2, arr7];
console.log(arr2);

//#endregion
//#region 6
// const arr5 = [saturday,sunday,monday,tuesday,wednesday,thursday,friday]
// let [0,1,2,3,4,5,6]=arr5
const DayOfWeek = 10;
switch (DayOfWeek) {
  case 0:
    console.log("saturday");
    break;
  case 1:
    console.log("sunday");
    break;
  case 2:
    console.log("monday");
    break;
  case 3:
    console.log("tuesday");
    break;
  case 4:
    console.log("monday");
    break;
  case 5:
    console.log("wednesday");
    break;
  case 6:
    console.log("thursday");
    break;
  case 7:
    console.log("friday");
    break;

  default:
    break;
}
//#endregion
//#region 7

let arr6 = ["a", "ab", "abc"];
let lengths = arr6.map((item) => item.length);
console.log(lengths);
//#endregion
//#region 8

function fun1(num) {
  const var1 = num / 3;
  const var2 = num / 5;
  if (var1 != 0 && var2 != 0) {
    console.log("devisible on both");
  } else console.log("no");
}
fun1(15);

//#endregion
//#region 9
const fun2 = (num2) => {
  const var3 = num2 * num2;
  console.log(var3);
};
fun2(5);
//#endregion
//#region 10

const person = {
  name: "joun",
  age: 25,
};
function per(person) {
  const { name, age } = person;
  return `${name} is ${age} years old`;
}
console.log(per(person));
//#endregiony
//#region 11
function fun3(...num) {
  const var4 = num1 + num2 + num3 + num4 + num5;
  console.log(num);
}
fun3(1, 2, 3, 4, 5);
//#endregion
//#region 12
function fun11() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Success");
      resolve("Success");
    }, 3000);
  });
}
fun11().then((value) => {});
//#endregion
//#region 13

// let num8 = [1, 3, 7, 2, 4];

// let num9 = Math.max(num8);

// console.log(num9);
//#endregion
//#region 14
const obj1 = {
  name: "joun",
  age: 30,
};

function fun5(obj1) {
  var key = Object.keys(obj1);
  console.log(key);
  // console.log(Object.keys(obj1));
}
fun5(obj1);
//#endregion
//#region 15
const var6 = "this quick brown fox";
function fun6(var6) {
  console.log(var6.split(" "));
}
fun6(var6);
//#endregion
//essay
//#region e1
//ForEach -- run array only at the same second use callBack Function We can.t stop it
//we use it when we don.t need to Return value
//ForOf In-- run array and object we can show index
// we use it when we need to return value
//#endregion
//#region e2
// temporal dead zone - its the area above variable defination  that we can.t access the variable in it
{
  //dead zone
  console.log(var7);

  const var7 = 15;
}
//#endregion
//#region e3
//  == compare between two values regardless the type of it - must be identical in values to gives true
// === compare between two values and between its type - must be identical in values and types to gives true
//#endregion
//#region e4
//try-catch - we use it to hold the err and stop running remain code - and it.s important to stop temain code from running to prevent server down
//#endregion
//#region e5

//conversion change the type of value`s variable - coarcion change the type of value`s variable but by obligation based on the operation we making

//conversion
let qq = "44";
let qn = Number(qq);
console.log(qn);
//coarcion
let num6 = 5;
let num7 = "5";
console.log(num6 + num7);
//#endregion
