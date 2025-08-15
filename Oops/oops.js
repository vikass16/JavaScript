const user = {
    username:"kohli",
    loginCount:18,
    SignIN: true,

    getUsersdetails : function(){
        // console.log("Got users detail from Database");
        // console.log(`username : ${this.username}`);
        console.log(this);
        
    }
}

// console.log(user.loginCount);
//console.log(user.getUsersdetails());
// console.log(this);

//=====================================================================================

class User {
    constructor(username, loginCount, isLoggedIn) {
        this.username = username;
        this.loginCount = loginCount;
        this.isLoggedIn = isLoggedIn;

        this.greeting = function(){
            console.log(`Welcome : ${username}`);
            
        }
    }
}

const userOne = new User("Vikas", 16, true)
const userTwo = new User("Kohli", 18, true)
console.log(userOne);
console.log(userTwo);
