// // 1. Create an array of 3 student names and add one more using push().
// let students = ["Ali", "Amir", "Asif"];
// students.push("David");
// console.log(students);

// // 2. Remove the last item from an array of fruits using pop().
// let fruits = ["Apple", "Banana", "Mango"];
// fruits.pop();
// console.log(fruits);

// // 3. Add "Monday" to the beginning of a days array using unshift().
// let days = ["Tuesday", "Wednesday", "Thursday"];
// days.unshift("Monday");
// console.log(days);

// // 4. Remove the first item from an array of colors using shift().
// let colors = ["Red", "Green", "Blue"];
// colors.shift();
// console.log(colors);

// // 5. Use splice() to insert "Math" and "Science" at index 2 of a subjects array.
// let subjects = ["English", "History", "Urdu"];
// subjects.splice(2, 0, "Math", "Science");
// console.log(subjects);

// // 6. Use splice() to remove 2 elements starting from index 1 of a cities array.
// let cities = ["Quetta", "Karachi", "Islamabad", "Lahore"];
// cities.splice(1, 2);
// console.log(cities);

// // 7. Use slice() to get the first 3 items from a countries array.
// let countries = ["Pakistan", "Dubai", "Qatar", "Bahrain", "China"];
// let firstThree = countries.slice(0, 3);
// console.log(firstThree);

// // 8. Convert the string "apple,banana,mango" into an array using split().
// let fruitString = "apple,banana,mango";
// let fruitArray = fruitString.split(",");
// console.log(fruitArray);

// // 9. Join an array of characters ['R','A'] into a single string using join().
// let chars = ['R', 'A'];
// let joinedString = chars.join("");
// console.log(joinedString);

// // 10. Combine two arrays ['pen','pencil'] and ['eraser','sharpener'] using concat().
// let array1 = ['pen', 'pencil'];
// let array2 = ['eraser', 'sharpener'];
// let combined = array1.concat(array2);
// console.log(combined);

// const cities = ["Quetta, Islamabad", "Karachi", "Lahore", "Peshawar", "Multan"];

// let citiesList = document.querySelector("#Cities");

// heading = document.createElement("h1");
// heading.textContent = "List of Cities through Array in JavaScript";
// document.body.prepend(heading);

// for (let i = 0; i < cities.length; i++) {
//     citiesList.innerHTML += `<li class="city-item">${cities[i]}</li>`;

// }

// var table = document.querySelector("#table");

// var num = 2;
// for (let i = 1; i <= 10; i++) {
//     // console.log(`${num} x ${i} = ${num * i}`);
//     table.innerHTML += `${num} x ${i} = ${num * i}<br><br>`;
// }

// var output = document.querySelector("#output");
// for (let i = 1; i <=10; i++){
//     if( i % 2 === 0){
//         document.write(i + "<br>");
//     }
// }

// var output = document.querySelector("#output");
// var fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

// for (let i = 0; i < fruits.length; i++) {

//  if (i === 2 ){
//     continue;
//  }
//   document.write(fruits[i] + "<br>");
// }

// var output = document.querySelector("#output");
// let sum = 0;
// for(let i = 1; i <= 10; i++) {
//     sum += i;
//     output.innerHTML += `Sum of numbers from 1 to ${i} is: ${sum}<br>`;
// }

// var name = prompt("Enter your name:");
// var output = document.querySelector("#output");

// output.innerHTML = `Hello, ${name}! Welcome to JavaScript.`;

// let fruits = ["apple" , "banana" , "orange" , "pineapple" , "watermelon" , "melon" , "mango" , "peach"];
//Push
// fruits.push("kiwi");
// document.write(`Fruits after push: <br><br> ${fruits.join(",  ")} `);
// // kiwi will be added to the end of the array

// //Pop
// fruits.pop();
// document.write(`Fruits after pop: <br><br> ${fruits.join(",  ")} `);
// // kiwi will be removed from the end of the array

// //Shift
// fruits.shift();
// document.write(`Fruits after shift: <br><br> ${fruits.join(",  ")} `);
// // apple will be removed from the beginning of the array

// //Unshift
// fruits.unshift("kiwi");
// document.write(`Fruits after unshift: <br><br> ${fruits.join(",  ")} `);
// // kiwi will be added to the beginning of the array

//Splice
// fruits.splice(2, 1, "grape");
// document.write(`Fruits after splice: <br><br> ${fruits.join(",  ")} `);
// // orange will be replaced with grape at index 2

// let fruits = ["apple" , "banana" , "orange" , "pineapple" , "watermelon" , "melon" , "mango" , "peach"];
// //Slice
// let slicedFruits = fruits.slice(1,2);
// document.write(`Sliced Fruits: <br><br> ${slicedFruits.join(",  ")} `);
// // This will create a new array with elements from index 1 to 1 (not including index 2)

// let fruits = ["apple" , "banana" , "orange" , "pineapple" , "watermelon" , "melon" , "mango" , "peach"];
// //Reverse
// let reversedFruits = fruits.reverse();
// document.write(`Reversed Fruits: <br><br> ${reversedFruits.join(",  ")} `);
// // This will reverse the order of the elements in the array

// let fruits = ["apple", "banana", "orange", "pineapple", "watermelon", "melon", "mango", "peach"];
// //Sort
// let sortedFruits = fruits.sort();
// document.write(`Sorted Fruits: <br><br> ${sortedFruits.join(", ")} `);

// let fruits = ["apple", "banana", "orange", "pineapple", "watermelon", "melon", "mango", "peach"];
// //Find Index
// let indexOfMango = fruits.indexOf("mango");
// document.write(`<br><br>Index of Mango: ${indexOfMango}`);
// // This will return the index of "mango" in the array, which is 6

// //Join Elements
// let joinedFruits = fruits.join(", ");
// document.write(`<br>Joined Fruits: ${joinedFruits}`);
// // This will return a string with all elements joined by a comma and space

// //Split String into Array
// let fruitString = "apple, banana, orange, pineapple, watermelon, melon, mango, peach";
// let splitFruits = fruitString.split(", ");
// document.write(`<br>Split Fruits: ${splitFruits.join(", ")}`);
// // This will create an array from the string by splitting it at each comma and space

// //Check if Array Contains Element
// let containsMango = fruits.includes("mango");
// document.write(`<br>Contains Mango: ${containsMango}`);
// // This will return true if "mango" is found in the array, otherwise false

// let name = "level";

// console.log(name.split("").reverse().join(""));
// This will reverse the string "level" and print "level" again, showing that it is a palindrome

// let input = prompt("Enter a string to check if it's a palindrome:");

// function isPalindrome(str) {
//     if(str === str.split("").reverse().join("")){
//         console.log("The string is a palindrome.");

//     }

//     else{
//         console.log("The string is not a palindrome.");
//     }
// }
// isPalindrome(input);

// let arr = ["quetta", "karachi", "lahore", "peshawar", "multan"];
// let input = document.querySelector("#input");
// let result = document.querySelector("#result");

// function checkCity(){
//     for(let i = 0; i < arr.length; i++){
//         if(input.value.toLowerCase() === arr[i].toLowerCase()){
//             result.innerHTML = `City found: ${arr[i]}`;
//             return;
//         }
//     }
//     result.innerHTML = "City not found.";
// }
// This function checks if the input city is in the array and displays the result
// It compares the input value with each city in the array, ignoring case differences.
