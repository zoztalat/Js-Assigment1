/***************************************************************(1) **************/
let converter = "123";
console.log(Number(converter) + 7);
/***************************************************************(2) **************/
function checker(n1) {
  if (Boolean(n1) == false) {
    return "Invalid";
  } else {
    return "valid";
  }
}
console.log(checker(0));
/***************************************************************(3) **************/

for (let i = 0; i <= 10; i++) {
  if (i % 2 == 0) {
    continue;
  } else {
    console.log(i);
  }
}
/*************************************************************** (4)**************/
let data = [1, 2, 3, 4, 5];
let datum = data.filter((ele) => {
  return ele % 2 == 0;
});
console.log(datum);
/***************************************************************(5) **************/
const arrays = [
  [1, 2, 3],
  [4, 5, 6],
];
const concatArrays = [].concat(...arrays);
console.log(concatArrays);

/***************************************************************(6) **************/
let day = 7;
switch (day) {
  case 1:
    console.log("Saturday");
    break;
  case 2:
    console.log("Sunday");
    break;

  case 3:
    console.log("Monday");
    break;

  case 4:
    console.log("Tuesday");
    break;

  case 5:
    console.log("Wednesday");
    break;

  case 6:
    console.log("Thurethday");
    break;

  case 7:
    console.log("Friday");
    break;
}
/***************************************************************(7) **************/
let countLeanght = ["a", "ab", "abc"];
let counter = countLeanght.map((ele) => {
  return ele.length;
});
console.log(counter);
/***************************************************************(8) **************/
function numChecker(n2) {
  if (n2 % 3 == 0 && n2 % 5 == 0) {
    return "Divisible by both";
  } else {
    return "cant Divisible by both";
  }
}
console.log(numChecker(15));
/***************************************************************(9) **************/
let countPower = (n3) => {
  return n3 ** 2;
};
console.log(countPower(5));
/***************************************************************(10) **************/
function distructingData() {
  const person = { Uname: "ziad", age: 25 };
  const { Uname, age } = person;
  return `${Uname} is ${age} years old`;
}
console.log(distructingData());
/***************************************************************(11) **************/
// function sumNums(n1, n2, n3, n4, n5) {
//   return n1 + n2 + n3 + n4 + n5;
// }
// console.log(sumNums(1, 2, 3, 4, 5));
/*  another solution  */
function sumNums(data = {}) {
  let { n1, n2, n3, n4, n5 } = data;
  return n1 + n2 + n3 + n4 + n5;
}
console.log(sumNums({ n1: 1, n2: 2, n3: 3, n4: 4, n5: 5 }));

/***************************************************************(12) **************/
function writeSucccess() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

writeSucccess().then((message) => {
  console.log(message);
});
/***************************************************************(13) **************/
function maxNum(ele) {
  return ele.reduce((max, current) => {
    return current > max ? current : max;
  });
}
console.log(maxNum([1, 3, 7, 2, 4]));
/***************************************************************(14) **************/

function findObjectKey() {
  let details = {
    uName: "ziad",
    age: 20,
  };
  return Object.keys(details);
}
console.log(findObjectKey());
/***************************************************************(15) **************/
let statement = "The quick brown fox";
console.log(statement.split(" "));
