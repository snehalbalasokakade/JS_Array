//array of marks

let marks = [98, 97, 94, 89, 85];
console.log(marks);//To print array
console.log(marks.length);//length is a property

//array of heros
let heroes = ["Batman", "Spiderman", "Ironman", "Thor", "Hulk"];
console.log(heroes);
console.log(heroes.length);//length is a property
console.log(typeof(heroes));;//to print typeof array

//array to print index
let price = [97, 95, 82, 91, 90, 76];
console.log(price[4]); //op 90
console.log(price[8]);//op undefined

//To change the values from array replace 91 with 52 in price array
price[3]=52;
console.log(price);

//looping over array to print array
let heros = ["Batman", "Spiderman", "Ironman", "Thor", "Hulk"];
for(let idx=0; idx<heros.length; idx++)
{
    console.log(heros[idx]);
}

//print the array using for of loop
let students = ["POOJa", "Snehal", "Monika", "Aditya", "Nikhil", "Manish"];

for(let x of students)
{
    console.log(x);
}

//Array methods in JS push() , pop(), toString
//push() method will add items at end of array
let fruits = ["Mango", "orange", "Banana"];
fruits.push("Apple", "Jackfruit");//push method add item at end of array
console.log(fruits); // OP all 5 fruits

//pop() method will delete item from end of array
let flowers = ["Lotus", "Rose", "Mogra", "Lily"];
let new_flowers= flowers.pop();
console.log(flowers);
console.log("delete items", new_flowers); 

//toString converts array to string
let foodItem = ["Panipuri", "Cake", "Gulabjamun", "Jalebi"];
console.log(foodItem.toString());//it will return new string, doesn't change existing
console.log(foodItem);//it will show same fooditem array 

//concat() method joins multiple arrays
console.log(fruits.concat(flowers)); //join fruits and flowers array

//unshift() method - add items at start of array
let names = ["sonu", "Monu", "Tonu"];
let updated_Names = names.unshift("pinu");
console.log("array after adding first value",names);

//shift() : delete from start and return
let colors = ["Red", "Orange", "Pink", "Yellow"];
let up_colors = colors.shift();
console.log("deleted value", up_colors);
console.log("array after deleting first value",colors);

//slice() :returns a piece of the array
let student = ["Sayli", "Sanchita", "Monika", "Manisha"];
let upStudents = student.slice(2,3);//it will return only first mentioned index
console.log(upStudents); // op "Monika"

//splice(): change the original array( add , remove, replace)
let heroines = ["Karina", "Karishma", "Rashmika", "Deepika", "Ketrina"];
let values = heroines.splice(1,2,100,200);
console.log(heroines);// ['Karina', 100, 200, 'Deepika', 'Ketrina']