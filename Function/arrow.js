
// line 3-17
const user = {
    username:"vikas",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`);
        console.log(this);
        
    }
}
user.welcomeMessage()
user.username = "Sam curran"
user.welcomeMessage()

//console.log(this);

// line 21-40

// function chai(){
//     let username = "vkkk"
//     console.log(this.username);
    
// }
// chai()

// const chai = function(){
//     let username = "vkkk"
//     console.log(this.username);
    
// }
// chai()

const chai = () => {
    let username = "vkkk"
    console.log(this.username);
    
}
chai()


// Arrow Function  ( line : 45-57)

// Explicit return
// const addTwo = (num1, num2) =>{
//     return num1 + num2
// }


// Implicit returns
// const addTwo = (num1, num2) => num1 + num2
 
// const addTwo = (num1, num2) => (num1 + num2)

const addTwo = (num1, num2) => ({username: "Virat"})
console.log(addTwo(3,6)); // this is for all addTwo methods





