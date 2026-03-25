// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler

const arr = [1, 2, 3];
console.log(arr.map((i) => i * 2));

Array.prototype.myMap = function (callback, thisArg) {
  if (this == null) {
    throw new TypeError("Array.prototype.myMap called on null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }

  const result = new Array(this.length);

  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }

  return result;
};

const double = (i) => i * 2;
const res = arr.myMap(double);
console.log(res);

const arr2 = [1, [2, [3, [4]]], 5];
const flattened = (arr) =>
  arr.reduce((acc, curr) => {
    if (Array.isArray(curr)) {
      acc.push(...flattened(curr));
    } else {
      acc.push(curr);
    }
    return acc;
  }, []);

console.log(flattened(arr2));

function outer() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}

const fn1 = outer();
const fn2 = outer();

fn1();
fn1();
fn2();
fn1();

const obj = {
  name: "JS",
  meta: {
    version: "ES6",
  },
};
const copy = structuredClone(obj);
console.log(copy);

const numbers = [1, 2, 2, 3, 4, 4, 5];
const notDup = numbers.reduce((acc, curr) => {
  if (!acc.includes(curr)) acc.push(curr);
  return acc;
}, []);

console.log("notDup: ", notDup);

const unique = [...new Set(numbers)];
console.log("unique: ", unique);

function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

const init = once(() => {
  console.log("Initialized");
});

init();
init();
init();
