
// Question 1
// const name = 'Emmanuel';
// const age = 23;
// const country = 'Nigeria';
// const introduction = `My name is ${name}, I am ${age} years old and I live in ${country}`;

// console.log(introduction);

// Question 2
const quote = 'Wake up to reality! Nothing ever goes as planned in this accursed world.';

const quoteUpperCase = quote.toUpperCase();
const quoteLowerCase = quote.toLowerCase();
// console.log(quoteUpperCase);
// console.log(quoteLowerCase);

// Question 3
const word = 'JavaScript';
const reversedWord = word.split('').reverse().join('');
// console.log(reversedWord);

// Question 4
const a = 20;
const b = 30;
const c = 50;
const total = a + b + c;
// console.log(total);

// Question 5
const d = 10;
const e = 5;
const f = 2;
const g = 3;
const h = 4;
const result = (d + e + f + g + h) / 5;
// console.log(result);

// Question 6
// const score = "50";
// const age = 18

// if (score >= 60 && age >= 18) {
//   console.log('Approved')
// } else {
//   console.log('decline')
// }

// Question 7
const accountBalance = 7000;
const enteredPin = 1234;
const correctPin = 1234;
if (enteredPin === correctPin && accountBalance >= 5000) {
  console.log('Access granted');
} else {
  console.log('Access denied');
}