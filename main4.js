// OBJECT -- An object is a key-pair value, or key-value pair.

let user1 = {
    name: 'Matthew',
    user1age: 400,
    user1address: 'Lagos',
    user1gender: 'Male'
};
console.log(user1);
console.log(user1.name);

// Data Destructuring -- Turning the keys to variables, by calling out all the keys in an object.

// Destructure user1

let {name, user1age, user1address, user1gender} = user1;
console.log(user1address);
console.log(user1age);

let user2 = {
    firstName: 'Blessing',
    user2age: 300,
    address: 'Ibadan',
    user2gender: 'Female'
};
console.log(user2);
console.log(user2.address);

let user3 = {
    mainName: 'Oladiran',
    location: 'Ogbomso',
};
console.log(user3);
console.log(user3.mainName);



// Destructure user2

let {firstName, user2age, address, user2gender} = user2;
console.log(firstName);
console.log(user2gender);



// SPREAD OPERATOR (...)
// We use spread operator to combine details of two objects.
// If two objects have the same keys, the last object will overwrite the earlier object.

let mergedUsers = {...user1, ...user2};
console.log(mergedUsers);



// METHOD -- 
// Are functions that are associated with objects. They can perform actions on the object or return information about it.
// Methods are defined inside the oject and can be called using the dot(.) notation.

let myRobot = {
    walking: function() {
        console.log('I am walking');
    },
    dance: function() {
        console.log('I can dance');
    },
    jump: function() {
        console.log('I can jump');
    },
};

console.log(myRobot);
console.log(myRobot.walking());
console.log(myRobot.dance());
console.log(myRobot.jump());



// STRING METHODS
// Are functions that are built into the String object. 
// They can be used to perform operations on strings, such as searching, replacing, and manipulating text.
// Some common string methods include:

let str = 'Bolaji is a boy';
console.log(str);

// 1.   length

console.log(str.length);    // to check the length of a string

// 2.   charAt()
console.log(str.charAt(3)); // to check which character is at index 3

// 3.   includes()
console.log(str.includes('a')); // to check if a character is in a string

// 4.   indexOf()
console.log(str.indexOf('j'));  // to check the index of a character.

// 5.   replace()
console.log(str.replace('Bolaji', 'Matthew')); // to replace a char

// 6.   split()
console.log(str.split(''));

// 7.   toUpperCase()
console.log(str.toUpperCase()); // to change to upper case  

// 8.   toLowerCase()
console.log(str.toLowerCase()); // to change to lower case 

// 9.   trim()
let greet = '  hey';
console.log(greet);

console.log(greet.trim()); // to remove the empty space



// NUMBER METHODS
// Are functions that are built into the Number object.
// They can be used to perform operations on numbers, such as rounding, parsing, and converting between different number systems.
// Some common number methods include:

let digit1 = 456.8;
console.log(digit1);


// 1.   toFixed()
console.log(digit1.toFixed());  // rounds up to an equiv whole number 

// 2.   toPrecision()
console.log(digit1.toPrecision()); // returns back to a float

// 3.   toString()
console.log(digit1.toString()); // converts to a string

// 4.   toExponential()
console.log(digit1.toExponential());    // converts to an exponential

// To convert a string to a number 

digit1 = '456.8';
console.log(digit1);

// 5.   Number() function

console.log(Number(digit1));

// 6.   parseInt() function
console.log(parseInt(digit1));  // converts to a whole number without rounding up

// 7.   parseFloat() function
console.log(parseFloat(digit1));    // converts to a float

// 8.   additional operator (+)
console.log(+digit1);

let digit3 = '3';
let digit4 = '4';

let sum = Number(digit3) + Number(digit4);
console.log(sum);



// FUNCTIONS
// Are block of code that perform a specific task.
// We declare a function by using the keyword function, function name, (), and {}.
// Types of function

// 1.   Named/Regular function
// e.g function greetMe(){}

// 2.   Arrow function -- It's a concise/shorthand way of writing function
// e.g ()=>{}
// call back functions are executed after an action has taken place.

let myNamee = 'Matthew';
function sayHello(){                    // anonymous function
    console.log(`Hello, ${myNamee}`);
}

sayHello();             // calling or invoking a function
















