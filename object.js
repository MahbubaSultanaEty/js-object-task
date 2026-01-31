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

// converting to array
// finding property using index number
let key2 = Object.keys(car);
console.log(key2);
console.log(key2[2]);


// changing value
let brand = car.make;
car.make = 'lamborgini'
console.log(brand);

console.log(car);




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



// Task-4
// Count the number of properties.

let student2 = {
    name: 'Ariana Grande',
    age: 21,
    city: 'Gaibandha',
    isStudent: true
};

keys = Object.keys(student2);
console.log(keys.length);

// or
let count = Object.keys(student2).length;
console.log(count);

// or using loop
for (let i = 0; i <= keys.length; i++){
    console.log(i);
}


// Task-5 (Hard)
// Loop through an object and print the key-value pairs with their types


// Expected Output:

// key: name | type:  string
// key: age | type:  number
// key: city | type:  string
// key: isStudent | type:  boolean

let myObject = {
    name: 'John Doe',
    age: 25,
    city: 'Example City',
    isStudent: true
};

for (let key in myObject) {
    // console.log(key);
    console.log("key:", key, "|", "type: " ,typeof(myObject[key]))
}

// Task-5 (Hard) – AI Version

// Loop through an object and print the key-value pairs, their types, and indicate if the value is a string or not.

// Expected Output:
// key: firstName | value: Ayesha | type: string | isString: yes
// key: lastName  | value: Sultana | type: string | isString: yes
// key: age       | value: 22 | type: number | isString: no
// key: isEmployed| value: false | type: boolean | isString: no
// key: city      | value: Dhaka | type: string | isString: yes

let person = {
  firstName: "Ayesha",
  lastName: "Sultana",
  age: 22,
  isEmployed: false,
  city: "Dhaka"
};

for (let info  in person) {
    // console.log(info);
    console.log("key:", info, "|", "value: ", person[info], "|", typeof(person[info]),"|", "isString: ", typeof(person[info]) === "string");
}
// key: city      | value: Dhaka | type: string | isString: yes