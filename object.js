// Task-1
// Access the 'golden rod' color value in output.

const colors = {
    red: "#ff0000",
    green: "#00ff00",
    blue: "#0000ff",
    "golden rod": '#daa520'
};

let key = "golden rod";
console.log(colors[key]);

let keys = Object.keys(colors);
console.log(keys);
console.log(keys[3]);



// Task-2
// For this object below add a property named passenger capacity with value 5

const car = {
    make: "Toyota",
    model: "Corolla",
    year: 2020
};

car["passenger capacity"] = 5;

console.log(car);
let key2 = Object.keys(car);
let brand = car.make;
car.make = 'lamborgini'
console.log(brand);

console.log(car);
console.log(key2);
console.log(key2[2]);


// Task-3
// Display the physics marks as output.

const student = {
    name: "Hamim Sakep",
    id: 5421,
    physics: {
        subject: "HSC Physics",
        author: "Shahjahan Tapan",
        marks: 30
    }
};

console.log(student.physics.marks);