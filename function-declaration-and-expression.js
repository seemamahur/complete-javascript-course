//function declaration

function calcAge(birthAge){
    return 2025 - birthAge;
}

const result= calcAge(1990);
console.log(result);



//function expressiona or Anonymous => function without a name.

const calcAge2= function(birthAge){
    return 2025 - birthAge;
}

const result2= calcAge2(1990);
console.log(result2);

Ex :-
// Common Use Cases

// Callbacks
setTimeout(function () {
  console.log("Hello");
}, 1000);


// Event Handlers
// button.addEventListener("click", function () {
//   console.log("Clicked");
// });



// Array function 

const calAge3= birthAge => 2025 - birthAge;
const result4= calAge3(1990);
console.log(result4);


const calcAge4 = birthAge => {
    const age = 2037 - birthAge;
    const retirement = 65 - age;
    return retirement;
}

console.log(calcAge4(1991));


//or

const calcAge5 = (birthAge, firstName, lastName) => {
     const age = 2037 - birthAge;
     const retirement = 65 - age;
     return `${firstName} ${lastName} retires in ${retirement} years.`;
}



console.log(calcAge5(1991, 'Jonas', 'Schmedtmann'));
console.log(calcAge5(1991, 'Seema', 'Mahur'));