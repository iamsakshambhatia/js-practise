// var: hoisted in Global Scope
// let, const: block scoped: Script
// {}

var a = 1;
let b = 2;
{
  var a = 10; // this a shadows the outer a
  let b = 20;
  const c = 30;

  console.log(a);
  console.log(b);
  console.log(c);
}
console.log(a);
console.log(b);
// console.log(c);

let x = 40;
function abc() {
  var x = 50;
  console.log(x);
}
abc();
console.log(x);

console.log("--------------");

function test() {
  var a = 90;
  function inner() {
    console.log(a);
  }
  return inner;
}
var fn = test();
console.log(fn);
fn(); // closure: this function doesn't remember the value of a, but it remembers the reference of a

console.log("--------------");

// function outer() {
//   for (let i = 1; i <= 5; i++) {
//     setTimeout(function () {
//       console.log(i);
//     }, i * 1000);
//   }
// }
// outer();

console.log("--------------");

function outerVar() {
  for (var i = 1; i <= 5; i++) {
    function closure(i) {
      setTimeout(function () {
        console.log(i);
      }, i * 1000);
    }
    closure(i);
  }
}
outerVar();
