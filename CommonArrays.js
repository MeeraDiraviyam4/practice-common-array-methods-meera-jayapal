/* Task 1: Create the Order System
Create a multi-dimensional array called orders with two rows:
● The first row stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”).
● The second row stores three pastry orders (e.g., “Croissant”, “Muffin”,
“Bagel”).*/
let orders = [
    ["Latte", "Tea", "Expresso"],
    ["Croissant", "Muffin", "Bagel"]

];

// Task 2: Log the number of drinks and number of pastries by using .length on each row.
console.log("Number of Drinks:", orders[0].length);
console.log("Number of Pastries:", orders[1].length);

/* Task 3: Access Orders Using Bracket Notation
Use bracket notation to log a specific drink and a specific pastry using hardcoded numbers.
For example, you might want to log the first drink and last pastry. Do this for three combinations.*/
console.log("First Drink:", orders[0][0]);
console.log("Last Pastry:", orders[1][2]);
console.log("Second Drink:", orders[0][1]);

// Task 4: Access Orders Dynamically with Variables
let drinkIndex = 1;
let pastryIndex = 2;
console.log("Selected Drink:", orders[0][drinkIndex]);
console.log("Selected Pastry:", orders[1][pastryIndex]);

/* Task 5: Write a loop that logs all the items in the drink category, ensuring the loop
dynamically adjusts to the number of items using .length.*/
for (let i = 0; i < orders[0].length; i++) {
  console.log("Drink order", i + 1,":", orders[0][i])
}

// Task 6: Add a New Order & Track Length
orders[0].push("flat white");
console.log("Updated number of drinks:", orders[0].length);

//Declare two variables and use them with bracket notation to log the selected order dynamically.
let selectedDrink = 3;
let selectedPastry = 2;
console.log("Dynamically selected Drink:", orders[0][selectedDrink]);
console.log("Dynamically selected Pastry:", orders[1][selectedPastry]);

