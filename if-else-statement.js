🔹 if–else statements allow a program to make decisions based on conditions.

🔹 How Decision Making Works
1-Condition is checked
2-If true → execute if block
3-If false → move to else if / else
4-Only one block executes


🔹 Basic if Statement  => Runs code only if the condition is true.

if (age >= 18) {
    console.log("You are eligible to vote");
}


🔹 if–else Statement  => Runs one block if condition is true, another if false.

if (age >= 18) {
  console.log("You are eligible to vote");
} else {
  console.log("You are not eligible to vote");
}


🔹 else if (Multiple Decisions)  => Used when there are multiple conditions.

let marks = 75;

if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 75) {
  console.log("Grade B");
} else if (marks >= 50) {
  console.log("Grade C");
} else {
  console.log("Fail");
}





🔹 Nested if–else => if inside another if.

if (isLoggedIn) {
    if (isAdmin) {
      console.log("Admin access");
    } else {
      console.log("User access");
    }
}
  

🔹 Ternary Operator (Short Decision) => Single-line if–else.

let result = age >= 18 ? "Adult" : "Minor";
