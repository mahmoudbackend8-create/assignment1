const path = require("node:path");
const fs = require("node:fs");
//#region 1
console.log(__dirname);

console.log(__filename);

//#endregion
//#region 2

console.log(path.basename("D:\\emaira\\outside.js"));

//#endregion
//#region 3

const PathObj = path.parse("D:emaira\nodeSection.js");
console.log(path.format(PathObj));

//#endregion
//#region 4

console.log(path.basename("D:emaira\nodeSection.js"));

//#endregion
//#region 5

const PathObj2 = path.parse("D:emaira\nodeSection.js");
console.log(PathObj2);

//#endregion
//#region 6
const filePath = "D:\\emaira\\outside.js;D:\\emaira\\outside.js";
console.log(path.isAbsolute(filePath));
//#endregion
//#region 7
path.format({
  //opposite of purse
  root: "D:\\",
  dir: "D:\\emaira",
  base: "outside.js",
  ext: ".js",
  name: "outside",
});

//#endregion
//#region 8
const filePathR = "./outside";
console.log(path.resolve(filePathR));
//#endregion
//#region 9

const fPath1 = "./folder1/folder2/index.js";
const fPath2 = "./folder11/folder22/index1.js";
const join1 = path.join(fPath1, fPath2);
console.log(join1);
//#endregion
//#region 10
const filePath4 = path.resolve("./111.txt");
if (fs.existsSync(filePath4) == true) {
  fs.unlinkSync(filePath4);
}

//#endregion
//#region 11
const newFolder = path.resolve("./data");
fs.mkdirSync(newFolder);
//#endregion
//#region 12
const Event = require("node:events");
const eventEmit = new Event();
eventEmit.on("start", () => {
  console.log("welcome event triggered");
});
eventEmit.emit("start");
//#endregion
//#region 13
const eventEmit2 = new Event();
eventEmit2.on("login", (userName) => {
  console.log(`user loged in : ${userName}`);
});
eventEmit2.emit("login", "Mahmoud");
//#endregion
//#region 14

const filePath2 = path.resolve("./test.txt");
console.log(filePath2);

fs.readFile(filePath2, { encoding: "utf-8" }, (err, data) => {
  if (err) {
    console.log(err);
  } else {
    console.log(data);
  }
});
//#endregion
//#region 15
const filePath3 = path.resolve("./async.txt");
fs.writeFile(filePath3, "Async Save", (err) => {
  if (err) {
    console.log(err);
  }
});
//#endregion
//#region 16
console.log(fs.existsSync(filePath3));
//#endregion
//#region 17
const os = require("node:os");
console.log({ platform: os.platform(), arch: os.arch() });

//#endregion
//bonus
/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function (arr, k) {
  for (let i = 0; i < arr.lengh; i++) {
    let missing = arr[i] - (i + 1);
    if (missing <= k) {
      return k + 1;
    }
  }
  return k + arr.length;
};
const res = findKthPositive([2, 3, 4, 7, 11], 5);
