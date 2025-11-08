// Array Ep 20

// const frouts = ["Banana", "Orange", "Apple", "Mango"];
const colorsOfRainbow = [["Red",1], ["Orange",2], ["Yellow",3], ["Green",4], ["Blue",5], ["Indigo",6], ["Violet",7]];

// colorsOfRainbow.splice(0, colorsOfRainbow.length);

function printColors({4:blue, 0:{0:red}}) {
    console.log(blue, red);
}

printColors(colorsOfRainbow);
function printColors([ , , , , [blue], [red] ]) {
    console.log(blue, red);
}

// const [a,b] = colorsOfRainbow;
// console.log(a,b);




// console.log("Array Ep 20");



// const students = {
//     name: "John",
//     age: 22,
//     courses: ["Math", "Science", "Art"],
//     address: {
//         city: "New York",
//         country: "USA"
//     }
// }
// const {address: {city: userCity}} = students;

// console.log(userCity);// New York
// const {name: userName, address: {country}} = students;
// Destructuring Nested Objects



// shift() - remove first element
// unshift() - add element to the beginning

// push() - add element to the end
// pop() - remove last element

// End of Array Ep 20

