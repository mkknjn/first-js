
// 1. Print entered number
// let num = Number(prompt("Enter a number:"));
// console.log(num);


// 2. Divisible by 3 and 4
// let num = Number(prompt("Enter a number:"));
// if (num % 3 === 0 && num % 4 === 0)
//   console.log("Yes");
// else
//   console.log("No");

// 3.Print maximum of two numbers
// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// console.log(Math.max(a, b));

// Positive or Negative
// let num = Number(prompt("Enter a number:"));
// if (num < 0)
//   console.log("Negative");
// else
//   console.log("Positive");

// Max and Min of three numbers
// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// let c = Number(prompt("Enter third number:"));
// console.log("Max element =", Math.max(a, b, c));
// console.log("Min element =", Math.min(a, b, c));

// Even or Odd
// let num = Number(prompt("Enter a number:"));
// if (num % 2 === 0)
//   console.log("Even");
// else
//   console.log("Odd");


// vowel or consonant

// let ch = prompt(" enter a letter");

// switch (ch) {
//   case "a":
//   case "e":
//   case "i":
//   case "o":
//   case "u":
//     console.log("Vowel");
//     break;
//   default:
//     console.log("Consonant");
// }

// Print numbers 1 → n

// let n = Number(prompt("Enter a number:"));
// let output = "";
// for (let i = 1; i <= n; i++) {
//   output += i + " ";
// }
// console.log(output);

// Multiplication table up to 12
// let num = Number(prompt("Enter a number:"));
// let result = "";
// for (let i = 1; i <= 12; i++) {
//   result += num * i + " ";
// }
// console.log(result);

// Print even numbers 1 → n

// let n = Number(prompt(" enter a number:"));

// for (let i = 1; i <= n; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//     }
//     else
//       console.log("please enter a number bigger than 1")
// }


// Power of two integers
// let base = Number(prompt("Enter base:"));
// let power = Number(prompt("Enter power:"));
// console.log(base ** power);

// let s1 = Number(prompt("enter the grade of firsr subject : "));
// let s2 = Number(prompt("enter the grade of firsr subject : "));
// let s3 = Number(prompt("enter the grade of firsr subject : "));
// let s4 = Number(prompt("enter the grade of firsr subject : "));
// let s5 = Number(prompt("enter the grade of firsr subject : "));

// let total = s1 + s2 + s3 + s4 + s5;
// let average = total / 5;
// let percentage = (total / 500) * 100;

// console.log("total =", total);
// console.log("average =", average);
// console.log("percentage  =", percentage);


// Days in a Month

// let month = Number(prompt("enter the number of month (1:12)"));

// switch (month) {
//   case 1:
//   case 3:
//   case 5:
//   case 7:
//   case 8:
//   case 10:
//   case 12:
//     console.log("عدد الأيام: 31");
//     break;

//   case 4:
//   case 6:
//   case 9:
//   case 11:
//     console.log("عدد الأيام: 30");
//     break;

//   case 2:
//     console.log("عدد الأيام: 28 أو 29");
//     break;

//   default:
//     console.log("invalid month");
// }

// Grade Calculation

// let physics = Number(prompt("Physics marks:"));
// let chemistry = Number(prompt("Chemistry marks:"));
// let biology = Number(prompt("Biology marks:"));
// let math = Number(prompt("Mathematics marks:"));
// let computer = Number(prompt("Computer marks:"));

// let percentage = (physics + chemistry + biology + math + computer) / 5;

// console.log("Percentage =", percentage);

// if (percentage >= 90) console.log("Grade A");
// else if (percentage >= 80) console.log("Grade B");
// else if (percentage >= 70) console.log("Grade C");
// else if (percentage >= 60) console.log("Grade D");
// else if (percentage >= 40) console.log("Grade E");
// else console.log("Grade F");


// Days in a month (switch)
// let month = Number(prompt("Enter month number:"));
// switch (month) {
//   case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//     console.log("Days in Month: 31"); break;
//   case 4: case 6: case 9: case 11:
//     console.log("Days in Month: 30"); break;
//   case 2:
//     console.log("Days in Month: 28 or 29"); break;
//   default:
//     console.log("Invalid month number");
// }

// Vowel or consonant(switch)

// let ch = prompt("Enter a character:").toLowerCase();
// switch (ch) {
//   case 'a':
//   case 'e':
//   case 'i':
//   case 'o':
//   case 'u':
//     console.log("Vowel");
//     break;
//   default:
//     console.log("Consonant");
// }

// Max between two numbers (switch)
// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// switch (true) {
//   case a > b:
//     console.log("Max =", a);
//     break;
//   default:
//     console.log("Max =", b);
// }

// Even or odd (switch)
// let num = Number(prompt("Enter a number:"));
// switch (num % 2) {
//   case 0:
//     console.log("Even");
//     break;
//   case 1:
//     console.log("Odd");
//     break;
// }

// Positive / Negative / Zero;
// let num = Number(prompt("Enter a number:"));
// switch (true) {
//   case num > 0:
//     console.log("Positive");
//     break;
//   case num < 0:
//     console.log("Negative");
//     break;
//   default:
//     console.log("Zero");
// }

// Simple Calculator
// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// let op = prompt("Enter operator (+, -, *, /):");

// switch (op) {
//   case '+':
//     console.log("Result =", a + b);
//     break;
//   case '-':
//     console.log("Result =", a - b);
//     break;
//   case '*':
//     console.log("Result =", a * b);
//     break;
//   case '/':
//     if (b !== 0) console.log("Result =", a / b);
//     else console.log("Cannot divide by zero");
//     break;
//   default:
//     console.log("Invalid operator");
// }