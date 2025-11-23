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
 let count=0
const sum=(...numbers)=>{
  return count+numbers
}
console.log(sum(1,2,3))





//4.rest operator
let numbers=[10,20,30,40,50];
numbers[10]=1;
let remaining=[];
numbers[20,30,40,50]=remaining;
//nested object destructuring
let user = {
  name: "Alice",
  address: {
    city: "Bengaluru",
    pin: 560001,
    geo: { lat: 11.22, lng: 77.33 }
  }
};
user[city,pin]=details;
console.log(details.city);
//6.arrow function
 const multiply=(a,b)=>{
    return a*b;
}
//optional chaining
let emp = {
  name: "Prakash",
  details: {
    department: "IT",
    profile: { role: "Developer" }
  }
};
console.log(emp.details.profile.role);