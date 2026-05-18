const information = "I am going to school";

// methods and properties of strings

// length, touppercase and tolowercase,split,join,reverse,trim 

// const result = information.length;

// console.log(result);

// change to uppercase
// console.log(information.toUpperCase());

// change to lowercase
// console.log(information.toLowerCase());

// change to split
// console.log(information.split(" ").join("-"));

// change to trim
// console.log(information.trim());

// concanitate -template literals
// const a = "434";
// const b = "ub3";
// const result = a + b;
// console.log(result);

// const firstName = "John";
// const lastName = "Doe";
// const fullName = `${firstName} ${lastName}`;
// console.log(fullName)

// Question - use template literals to write ."My name is John peter. i am a boy. i live in lagos state,nigeria

// const firstname = "John";
// const lastname = "peter";
// const sex = "boy"
// const state = "lagos state"
// const country = "nigeria"
// const info = `my name is ${firstname}${lastname} i am a${sex} i live in ${state} ${country}`
// console.log(info)

// conditional statement
const a = 20;
if (a >= 70 && a <= 100) {
  console.log("Excellent")
} else if (a >= 50 && a <= 69) {
  console.log("Good")
} else if (a >= 40 && a <= 49) {
  console.log("Pass")
} else {
  console.log("fail")
}

// build a system that accept a nigerian above 18 to vote
const country = "nigeria"
const age = 18

if (country === "nigeria" && age >= 18) {
  console.log('Approved')
} else {
  console.log('decline')
}