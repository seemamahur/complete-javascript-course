function calTip(bills){
   const tip = bills >=100 && bills<=300 ? bills * 0.15 : bills * 0.2;
   return tip;
}

let bills=[100,200,300,400,500];
let tips=[];
let totals=[];
let sum = 0;

for(let i=0; i<bills.length; i++ ){
    let tip=calTip(bills[i]);
   tips.push(tip);
   let total =tip + bills[i];
   totals.push(total);

   sum += total;

}

console.log(totals);
console.log(sum);


function calAverage(arr){
    let sum =0;
    for(let i=0; i< arr.length; i++){
       sum+= arr[i];
    }
    console.log(sum);
}

calAverage([2,3,6]);


const calcAverage = function (arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
    }
    console.log(sum);
}

calcAverage([2,3,6]);


const calcAverages = arr => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
    }
    console.log(sum);
}
calcAverages([2,3,6]);