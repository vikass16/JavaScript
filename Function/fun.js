// console.log("V");
// console.log("I");
// console.log("K");
// console.log("A");
// console.log("S");

function sayMyName(){
    console.log("V");
    console.log("I");
    console.log("K");
    console.log("A");
    console.log("S");
}

// sayMyName()

// line 18-29
function addTwoNUm(num1,num2){
    console.log(num1+num2)
}
addTwoNUm(3,5)

function addTwoNUm(num1,num2){
   let res=num1+num2
   return res
}

const res = addTwoNUm(3,6)
console.log("Result : ",res);


// line 32-41
function loginUserMessage(username ="Cap and Sam"){
    if(username === undefined){
        console.log("Please enter the username");
        return
    }
    return `${username} just logged in`
}

//console.log(loginUserMessage("Vikas"));
//console.log(loginUserMessage());


// line 42-46
function calculatecarPrice(...num){ // Rest Operator
    return num
}
//console.log(calculatecarPrice(20,30,82));

// Object    from line: 47-62
// const user = {
//     username : "vikas",
//     price : 200
// }

// function
function handleObject(anyObject){
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`);
}

// handleObject(user)
handleObject({
    username:"Henyr cavil",
    price :22290
})



// Arrays line 66-72
//const arrays = [200,300,400,500]
function returnSecondValue(getArray){
    return getArray[1]
}
//console.log(returnSecondValue(arrays));
console.log(returnSecondValue([10,20,60,45,48]))




