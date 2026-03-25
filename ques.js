const list = [
  { name: "john doe", isActive: true },
  { name: "jacob doe", isActive: true },
  { name: "jane", isActive: true },
  { name: "mike doe", isActive: false },
  { name: "joe", isActive: true },
  { name: "jean", isActive: false },
];

const active = list.filter((i) => i.isActive === true);
console.log(active);

const words = [
  "javascript",
  "prettier",
  "audio",
  "enormous",
  "shenanigans",
  "iceberg",
  "shenanigans",
  "prettier",
];

const vowels = "aeiou";

// const wordsStartWithVowel = words.filter(
//   (word) =>
//     word.startsWith("a") ||
//     word.startsWith("e") ||
//     word.startsWith("i") ||
//     word.startsWith("o") ||
//     word.startsWith("u"),
// );
const wordsStartWithVowel = words.filter((word) =>
  vowels.includes(word[0].toLowerCase()),
);
console.log(wordsStartWithVowel);

const count = words.reduce((acc, curr) => {
  if (acc[curr]) {
    acc[curr] = ++acc[curr];
  } else {
    acc[curr] = 1;
  }
  return acc;
}, {});
console.log(count);

const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
const resultant = numbers.reduce((acc, curr) => {
  if (!acc[curr]) {
    acc[curr] = Math.pow(curr, 2);
  }
  return acc;
}, {});
console.log(resultant);

const nested = [
  [1, 2],
  [3, 4],
  [5, 6],
];

const flattenedSquared = nested.flatMap((arr) =>
  arr.map((n) => Math.pow(n, 2)),
);
console.log(flattenedSquared);

// const flattened = nested.reduce((acc, curr) => {
//   acc.push(...curr);
//   return acc;
// }, []);
const flattened = nested.reduce((acc, curr) => [...acc, ...curr], []);

console.log(flattened);

const sumEven = numbers.reduce((acc, curr) => {
  if (curr % 2 === 0) {
    acc += curr;
  }
  return acc;
}, 0);
console.log(sumEven);

// Group an array of people { name, city } by city.

// Given orders { id, items: [{ price, qty }] }, calculate total revenue.

// Remove duplicate values from an array using reduce.

// Given an array of votes, return the winner.

// Transform an array into a lookup object using a specific key.

const people = [
  { name: "rakesh", city: "gurugram" },
  { name: "shivani", city: "noida" },
  { name: "shweta", city: "gurugram" },
  { name: "aman", city: "noida" },
  { name: "bhaskar", city: "noida" },
];

const grouped = people.reduce((acc, curr) => {
  if (!acc[curr.city]) {
    acc[curr.city] = [];
  }
  acc[curr.city].push(curr.name);
  return acc;
}, {});
console.log(grouped);

const orders = [
  {
    id: 1,
    items: [
      { price: 100, qty: 2 }, // 200
      { price: 50, qty: 1 }, // 50
    ],
  },
  {
    id: 2,
    items: [
      { price: 200, qty: 3 }, // 600
      { price: 150, qty: 2 }, // 300
    ],
  },
  {
    id: 3,
    items: [
      { price: 500, qty: 1 }, // 500
    ],
  },
  {
    id: 4,
    items: [], // edge case: no items
  },
  {
    id: 5,
    items: [
      { price: 100, qty: 0 }, // edge case: zero quantity
      { price: 80, qty: 5 }, // 400
    ],
  },
];

// const totalRevenue = orders.reduce((acc, curr) => {
//   acc += curr.items.reduce((iacc, icurr) => {
//     iacc += icurr.price * icurr.qty;
//     return iacc;
//   }, 0);
//   return acc;
// }, 0);

const totalRevenue = orders
  .flatMap((order) => order.items)
  .reduce((acc, { price, qty }) => acc + price * qty, 0);
console.log(totalRevenue);

const users = [
  { id: 101, name: "Alice", age: 25 },
  { id: 102, name: "Bob", age: 30 },
  { id: 103, name: "Charlie", age: 22 },
  { id: 104, name: "Diana", age: 28 },
];

const lookup = users.reduce((acc, { id, name, age }) => {
  if (!acc[id]) {
    acc[id] = { id, name, age };
  }
  return acc;
}, {});
console.log(lookup);

const newNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// expected o/p = []// Write a function to group numbers into even and odd.
// Expected output:
// {
//   even: [2, 4, 6, 8, 10],
//   odd: [1, 3, 5, 7, 9]
// }

const output = newNums.reduce((acc, curr) => {
  const key = curr % 2 === 0 ? "even" : "odd";
  if (!acc[key]) {
    acc[key] = [];
  }
  acc[key].push(curr);
  return acc;
}, {});
console.log(output);
