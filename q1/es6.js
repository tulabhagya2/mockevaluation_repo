//1.spread operator
let arr1=[10,20,30];
let arr2=[40,50];
let result=[...arr1,...arr2];
console.log(result)
//2.spread operator
let person={name:"venu",age:25};
let extra={city:"Bengaluru"};
let merged={...person,...extra};
console.log(merged);
//3.Rest Operator




//4.rest operator
let numbers=[10,20,30,40,50];
numbers[10]=1;
let remaining=[];
numbers[20,30,40,50]=remaining;

//6.arrow function
 const multiply=(a,b)=>{
    return a*b;
}
//