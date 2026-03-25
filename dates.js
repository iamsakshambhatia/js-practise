const data = [
  { name: "john doe", dob: true },
  { name: "jacob doe", dob: true },
  { name: "jane", dob: true },
  { name: "mike doe", dob: false },
  { name: "joe", dob: true },
  { name: "jean", dob: false },
];

const d1 = new Date();
const d2 = new Date(2026, 0, 18);
const d3 = new Date("2026-01-18");
console.log("d1: ", d1);
console.log("d2: ", d2);
console.log("d3: ", d3);

console.log("-------------------------");

console.log("d1.toString: ", d1.toString());
console.log("d1.toISOString: ", d1.toISOString());
console.log("d2.toString: ", d2.toString());
console.log("d2.toISOString: ", d2.toISOString());
console.log("d3.toString: ", d3.toString());
console.log("d3.toISOString: ", d3.toISOString());

console.log("-------------------------");

console.log(d1.getFullYear());
console.log(d1.getMonth());
console.log(d1.getDate());
console.log(d1.getDay());

console.log(d3.getFullYear());
console.log(d3.getMonth());
console.log(d3.getDate());
console.log(d3.getDay());

console.log("-------------------------");

const timestamp = Date.now();
const dateFromTimestamp = new Date(timestamp);
console.log("current timestamp: ", timestamp);
console.log("dateFromTimestamp: ", dateFromTimestamp);
console.log("dateFromTimestamp.toString: ", dateFromTimestamp.toString());
console.log("dateFromTimestamp.toISOString: ", dateFromTimestamp.toISOString());

console.log("-------------------------");

const jan1_2026 = new Date(2026, 0, 1);
const jan1_2025 = new Date(2025, 0, 1);

const jan1_2026Timestamp = jan1_2026.getTime();
const jan1Timestamp = jan1_2025.getTime();

console.log("jan1_2026Timestamp:", jan1_2026Timestamp);
console.log("jan1Timestamp: ", jan1Timestamp);

const diffInMs = jan1_2026Timestamp - jan1Timestamp;
console.log("diffInMs: ", diffInMs);

const MS_IN_A_DAY = 1000 * 60 * 60 * 24;
const diffInDays = diffInMs / MS_IN_A_DAY;

console.log("diffInDays: ", Math.floor(diffInDays));

// Create a date and add 7 days to it.

// Subtract 1 month from today.

// Set a date to last day of the current month.

// Convert a date to:

// toString()

// toDateString()

// toISOString()

// Format today’s date using Intl.DateTimeFormat for:

// en-IN

// en - US

// const today = new Date();
// const future = new Date(today);
// future.setDate(future.getDate() + 7);
// console.log("future: ", future);

// Check if today is before or after 2025-01-01.
const someday = new Date(2025, 0, 1);

// console.log(today.getTime() > someday.getTime());
// console.log(today > someday); // Date objects are converted to timestamps during comparison

// Sort an array of Date objects from oldest to newest.

const dates = [
  new Date(2024, 5, 10), // Jun 10, 2024
  new Date(2022, 11, 25), // Dec 25, 2022
  new Date(2025, 0, 1), // Jan 1, 2025
  new Date(2023, 2, 15), // Mar 15, 2023
  new Date(2024, 0, 5), // Jan 5, 2024
  new Date(2021, 8, 30), // Sep 30, 2021
];

// for (let i = 0; i < dates.length - 1; i++) {
//   for (let j = i + 1; j < dates.length; j++) {
//     if (dates[i] > dates[j]) {
//       [dates[i], dates[j]] = [dates[j], dates[i]];
//     }
//   }
// }
dates.sort((a, b) => a - b);
console.log("sorted dates: ", dates);

console.log(new Date("1998-03-15").getMonth());

dates
  .sort((a, b) => a.getMonth() - b.getMonth())
  .map((d) => console.log(d.toDateString(), "Month:", d.getMonth()));

// Check if two different Date objects represent the same moment.

// Why does getMonth() return 0 for January?

// What’s the difference between:

// getDate()

// getDay()?

// Why does "2024-06-01" behave differently in different countries?

// Why is comparing dates using === wrong?

// Why is toISOString() safer than toString() for storage?

const users = [
  { name: "Aarav", dob: "1998-03-15" },
  { name: "Neha", dob: "1995-11-02" },
  { name: "Rohan", dob: "2000-01-25" },
  { name: "Priya", dob: "1997-08-10" },
  { name: "Karan", dob: "1996-12-30" },
];

const today = new Date("2026-09-10");

const usersWithNextBirthday = users.map((user) => {
  const dob = new Date(user.dob);

  let nextBirthday = new Date(
    today.getFullYear(),
    dob.getMonth(),
    dob.getDate(),
  );

  if (nextBirthday < today) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }

  return {
    ...user,
    nextBirthday,
  };
});

console.log(usersWithNextBirthday);

const sorted = [...usersWithNextBirthday].sort(
  (a, b) => a.nextBirthday - b.nextBirthday,
);
console.log("sorted: ", sorted);

const nextUser = usersWithNextBirthday.reduce((acc, user) => {
  if (!acc || user.nextBirthday < acc.nextBirthday) {
    return user;
  }
  return acc;
}, null);

const { nextBirthday, ...nextUserWithBday } = nextUser;
console.log("nextUserWithBday: ", nextUserWithBday);
