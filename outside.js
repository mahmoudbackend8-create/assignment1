//#region 1
// switch (key) {
//     case value:

//         break;

//     default:
//         break;
// }
//#endregion
//#region 2
//shortHand If

// let age = 30;
// if (age > 20) {
//   console.log("yes");
// } else {
//   console.log("no");
// }
// age > 20 ? console.log("yes") : console.log("no");

// let price = 1000;
// let res = price == 1000 ? { price: price } : [];
// console.log(res);

//  statement   --  expresion
//#endregion
//#region 3

// const me={
//     name:'mahmoud',
//     age:30,
//     address:{
//         street:'nuzha',
//         roed:'seteen'
//     }
// }
// delete me.name
// console.log(me);

// const{address}=me
// let age=me.age

// let namee=me['name']

// //==

// let key="address"
// let ee=me[key]

// console.log(ee);
// console.log(namee);
// console.log(age);
// console.log(address);

// const {name:one}=me
//  console.log(one);

//  me.phone='01020'
// me['st']=[1,2,3]
//  console.log(me);

// let user = {
//   username1: "mahmoud",
//   age: 30,
// };
// user["mahmoud age"] = false;
// // console.log(user);

// // console.log(user["mahmoud age"]);

// const y = Object.keys(user)
// console.log(y);

// console.log(Object.freeze(user));

// user.age=32
// console.log(Object.values(user));
//#endregion
//#region 4

// let x = 8;
// const y = x == 1 ? "yes" : "no";
// console.log(y);

// const arr =[,1,2,3,3,4,5,4,3,2,5,9,3]
// console.log(arr.indexOf(3));
// console.log(arr.lastIndexOf(3));

//#endregion
//#region 5

// function fun1(num1,num2,num3=5){
//     const var1=num1+num2+num3
//     console.log(var1);

// }
// fun1(1,2,undefined)

// function fun2(nn) {
//   const { n1, n2, n3 = 2, n4 = 2, n5 = 2 } = nn;
//   const res = n1 + n2 + n3 + n4 + n5;
//   console.log(res);
// }
// fun2({ n1: 2, n2: 2 });

// function fun3(data){
// const {nn1,nn2,nn3}=data
// const ress=nn1+nn2+nn3
// return {result:ress,message:"done"}
// }
// const refun=fun3({nn1:1,nn2:2,nn3:3})
// console.log(refun);

// const arrFun = (data) => {
//   const { n1, n2 = 0, n3 = 0, n4 } = data;
//   const ress = n1 + n2 + n3 + n4;
//   return { result: ress, message: "done" };
// };
// const resArr = arrFun({ n1: 1, n4: 4 });
// console.log(resArr);

// const objj = {
//   nn1: 2,
//   nn2: 3,
//   funn: function () {
//     console.log({ funn: this });

//     const that = this;
//     function funnn() {
//       console.log({ fun2: that });
//       const xx= that.nn1 * that.nn2;
//       console.log(xx);

//     }
//     funnn();
//   },
// };

// console.log(objj.funn());

// const obj12 = {
//   q1: 10,
//   q2: 10,

//   funn1: function () {
//       console.log({ arrFuno: this });
//     const that = this;
//     const arrFun1 = () => {
//       console.log({ funn1: this });

//     };
//     arrFun1();
//     const arrFun2 = () => {
//       console.log({ arrFun1: that });
//     };
//     arrFun2();
//   },

//   arrFuno: () => {
//     console.log({ arrFuno: this });
//   },
// };
// obj12.funn1();
// obj12.arrFuno();
//you won.t need this when use arrFun in object
//#endregion

//#region 6

//loop
const loopVar = [1, 2, "three", 4, 5, "stop"];
// for (let i = 0; i <= loopVar.length - 1; i++) {
//   if ((loopVar[i] == "three")) {

//    break;
//   }
//   console.log(loopVar[i]);

// }

// for (let i = loopVar.length - 1; i >= 0; i--) {
//   if (loopVar[i] ==2) {
//     break;
//   }
//   console.log(loopVar[i]);
//   console.log(i);

// }

let ii = 0;
// do{
//     console.log(loopVar[ii]);
//     ii++

// }while(ii<loopVar.length)

// while(ii<loopVar.length-1){
//     console.log(ii);
//     ii++

// }

//#endregion

//#region 7
//find -- map - fillter
// const users = [
//   { userName: "mahmoud ", age: 30 },
//   { userName: "ahmed ", age: 21 },
//   { userName: "mahmoud1 ", age: 22 },
//   { userName: "mahmoud2 ", age: 33 },
//   { userName: "mahmoud3 ", age: 88 },
//   { userName: "ahmed1 ", age: 77 },
//   { userName: "ahmed2 ", age: 55 },
//   { userName: "ahmed3 ", age: 66 },
//   { userName: "mahmoud7 ", age: 21 },
// ];
// const FindRes = users.map((value, ind, obj) => {
//     value.cc=1
//     delete value.cc
    
//   return value
// });
// console.log(FindRes);





//#endregion
