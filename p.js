// challange 1.. write a function  to check if a student has passed or fail if the marks is greater than or equal to 40 
// re pass otherwise return fail.
function checkpassorfail(marks){
    if(marks>=40) return "pass";
    return "fail"
}; 

let marks=prompt("enter your marks: ");
console.log(checkpassorfail(marks));


// challange2 Imagine today is memorial day,and each item costing over 100 received a 10% discount 
// given a list of item prices,return the total cost after applying memorial day discount.
 function calculatecostsum(prices){
    let sum=0;
for(let i=0;i<prices.length;i++){
    if(prices[i]>100){

    let discount=prices[i]*0.1;
    let newprice=prices[i]-discount;
    sum = sum+newprice;
    }
    else{
        sum=sum+prices[i];
    }

}
return sum;
 }
 let prices=[120,50,600];
 console.log(calculatecostsum(prices));

//  challange3...write a function to convert an angle given in degrees to radians
function degreeconversion(degrees){
return degrees*(Math.PI)/180;

}
let degrees=prompt("enter the value of angle: ");
console.log(degreeconversion(degrees));

// challange4..write a function to convert a string to titlecase.
function titlecase(string){
    let res=' ';
    for(let i=0;i<string.length;i++){
        if (i===0|| string[i-1]===' '){
        res+=string[i].toUpperCase()
        }
        else{
           res+= string[i];
        }
    }
    return res;
}
let string=prompt("enter the string:");
console.log(titlecase(string));

// challange5.. write a function to add even numbers from 1 to n (inclusive)..
function sumofevennum(num){
    let sum=0;
    for(i=1;i<num.length;i++){
    if(num[i]%2==0){
         sum=sum+num[i];
    }
    
}
  return sum; 

}
let num=[1,2,3,4,5,6,7,8,9,10];
console.log(sumofevennum(num));
