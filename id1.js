/***********************
 Q1: var, let, const
************************/
function scopeExample() {
  var x = 10;
  let y = 20;
  const z = 30;

  if (true) {
    var x = 100;
    let y = 200;
    const z = 300;
    console.log(x, y, z);
  }

  console.log(x, y, z);
}
scopeExample();


/***********************
 Q2: Fruits array
************************/
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

function getSecondFruit() {
  return fruits[1];
}
console.log(getSecondFruit());


/***********************
 Q3: push & pop
************************/
function modifyArray(arr) {
  arr.push("New");
  arr.pop();
  return arr;
}
console.log(modifyArray([1, 2, 3]));


/***********************
 Q4: map - square
************************/
function squareNumbers(arr) {
  return arr.map(n => n * n);
}
console.log(squareNumbers([1,2,3,4]));


/***********************
 Q5: filter - odd numbers
************************/
function getOddNumbers(arr) {
  return arr.filter(n => n % 2 !== 0);
}
console.log(getOddNumbers([1,2,3,4,5]));


/***********************
 Q6: Object greeting
************************/
const person = {
  name: "Sejal",
  age: 21,
  occupation: "Student"
};

function greetPerson(p) {
  console.log(`Hello, I am ${p.name}`);
}
greetPerson(person);


/***********************
 Q7: Rectangle area
************************/
function calculateArea({width, height}) {
  return width * height;
}
console.log(calculateArea({width: 10, height: 5}));


/***********************
 Q8: Object keys
************************/
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({a:1,b:2}));


/***********************
 Q9: Merge objects
************************/
function mergeObjects(a, b) {
  return Object.assign({}, a, b);
}
console.log(mergeObjects({x:1}, {y:2}));


/***********************
 Q10: reduce - sum
************************/
function sumArray(arr) {
  return arr.reduce((sum, n) => sum + n, 0);
}
console.log(sumArray([1,2,3,4]));
