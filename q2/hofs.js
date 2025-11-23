let nums=[10,3,7,20,13,2];
let mapped=nums.map((ele)=>{
    return ele**2;
});
console.log(mapped);
//filter
let filtered=nums.filter((el)=>{
    let count=0;
    for(let i=0;i<nums.length;i++){
        if(nums%i==0){
            count++;
        }
    }
    if(count==2){
        return nums
    }
    

    

});


    

//reduce
let result=nums.reduce((acc,ele)=>{
    return acc+ele

},0);
console.log(result);
//sort
let sorted=nums.sort((a,b)=>{
    return a-b;

});
console.log(sorted);
//higher order function
function displayCar(){
    console.log("this is the car");
}
function displayTruck(){
    console.log("This is Truck");
}
function displayBike(){
    console.log("This is Bike");
}
function vechicleInfo(vechicleCategory,callbackFn){
    console.log(`this is category under ${vechicleCategory}`);
    callbackFn();

}
vechicleInfo("Car",displayCar)
vechicleInfo("Truck",displayTruck)
vechicleInfo("Bike",displayBike)