//#region 1

//REPL  -- terminal in node --you can write in the terminal

//peltInModules --

//path
//event
//fs

//#endregion
//#region 2
//path
//   \n equal enter
// console.log(__dirname);
// console.log(__filename);

const path = require("node:path");
console.log(path.extname("D:\\emaira\\outside.js"));
console.log(path.basename("D:\\emaira\\outside.js"));
console.log("D:\\emaira");
console.log("///////////////");
console.log(path.parse("D:\\emaira\\outside.js")); //s
console.log(
  path.format({
    //opposite of purse
    root: "D:\\",
    dir: "D:\\emaira",
    base: "outside.js",
    ext: ".js",
    name: "outside",
  })
);
console.log(path.delimiter); //separate between paths
//"D:\\emaira\\outside.js;D:\\emaira" --relative path
const filePath = "D:\\emaira\\outside.js;D:\\emaira\\outside.js";
console.log(filePath.split(path.delimiter));
console.log(path.isAbsolute(filePath));

const filePathR = "./outside//////////";
console.log(path.resolve(filePathR)); //transfere relative path to absolute
const filePath1 = path.resolve(filePathR);
console.log(path.normalize(filePath1)); // correct the path - clean the path
console.log(path.relative("./provide.js", "/outside.js"));

console.log(path.sep); //seperator path
const fPath1 = "./folder1/folder2/index.js";
const fPath2 = "./folder11/folder22/index1.js";
const join1 = path.join(fPath1, fPath2);
console.log(join1);

//#endregion
//#region 3
//events // return a class

const Event = require("node:events");
const eventEmit = new Event();
eventEmit.on("start", () => {
  console.log("welcome event triggered");
});
eventEmit.emit("start");
const eventEmit2 = new Event();
const funEv = (userName) => {
  console.log(`user loged in : ${userName}`);
};
eventEmit2.on("login", funEv);
eventEmit2.emit("login", "Mahmoud"); // it.s run when it.s see the event in method 'eventNames'
eventEmit2.emit("login", "Mahmoud"); // it.s run when it.s see the event in method 'eventNames'
eventEmit2.off("login", funEv); //stop event
console.log(eventEmit2.eventNames("login"));

eventEmit2.prependListener("start", () => {
  //run before line 68 -- run first
  console.log("welcome event triggered");
});

//#endregion
//#region 4
//fs
const fs = require("node:fs");
const filePath2 = path.resolve("./test.txt1");
console.log(filePath2);

// try {
// const readF= fs.readFileSync(filePath2,{encoding:"utf-8"})//block code until read -- not good
//   console.log(readF);

// } catch (err) {
//   console.log(err);

// }

// fs.readFile(filePath2,{encoding:"utf-8"},(err,data)=>{//taking time
// if(err){
// console.log(err);

// }else{
// console.log(data);

// }

// })


console.log("OKKKKKKKKKKKKK");

const filePath3 = path.resolve("./async.txt1");
console.log(filePath3);

fs.writeFile(filePath3, "Async Save", { flag: "a" }, (err) => {
  if (err) {
    console.log(err);
  }
});

console.log(fs.existsSync(filePath3));
const newFolder = path.resolve("./NewF");
// fs.mkdirSync(newFolder);

if (fs.existsSync(newFolder) == false) {
  fs.mkdirSync(newFolder);
}

// const filePath4 = path.resolve("./111.txt");
// fs.unlinkSync(filePath4);

const newFolder1 = path.resolve("./newF/NewF2");
fs.mkdirSync(newFolder1, { recursive: true }); //add parentt if isn.t exist


const filePath5=path.resolve("./async.txt")

const fsPromise = require("node:fs/promises");
fsPromise
  .readFile(filePath5, { encoding: "utf-8" })
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });
  async function readFun(){
    const filedata= await fsPromise.readFile(filePath5,{encoding:"utf-8"})
    console.log(filedata);
    
  }
    readFun()
    console.log("test");
    
  const os =require("node:os")
  console.log({platform:os.platform(),arch:os.arch()});
//#endregion
