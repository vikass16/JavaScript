
const score = 200

// if(score > 100){
//     const power = "fly"
//     console.log(`user power : ${power}`);
    
// }
//  console.log(`user power : ${power}`);

const balance = 1000
if(balance > 500) console.log("Excuted");
console.log("Test");

if(balance < 500){
    console.log("Less than");
}else if(balance < 750){
    console.log("less than 750");
    
}else{
    console.log("less than 2000");
    
}


const userLoggedIn = true
const debitCard = true
const loggedInFromEmail = true
if(userLoggedIn && debitCard){
    console.log("Allow to shopping");
}

if(userLoggedIn || loggedInFromEmail){
    console.log("user logged in");
    
}