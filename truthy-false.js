//“In JavaScript, falsy values are those that evaluate to false in a boolean context, such as 0, "", null, undefined, and NaN. All other values are considered truthy.”
//  0, '' ,undefined ,null , NaN, -0, 0n

//This concept is important for conditional checks, default values, and validations.”

//Falsy Values (Exactly 8)
Value	     Why falsy
false	     Boolean false
0	         Number zero
-0	         Negative zero
0n	         BigInt zero
""	         Empty string
null	     No value
undefined	 Not assigned
NaN	         Not a number

//5 falsy value  => 0, '' ,undefined ,null , NaN 


console.log(Boolean(0));
console.log(Boolean(undefined));
console.log(Boolean('jonas'));
console.log(Boolean({}));
console.log(Boolean(''));
console.log(Boolean("0"));



Example :-

false
false
true
true
false
true