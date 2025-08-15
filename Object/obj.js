
//Object literals

const mySym = Symbol("key")

const JsUser = {
    name : "Vikas",
    "full_name" : "Vikas kumar",
    age: 18,
    [mySym]: "myKey",
    locatin : "Delhi",
    email : "vk@18",
    isLoggedIn: false,
    lastLoggedInDays: ["Monday","Saturday"]
}

// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser["full_name"]);
// console.log(JsUser.mySym);

JsUser.email = "vikas@123.com"
// Object.freeze(JsUser)

JsUser.email="vikas@email.org"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS Users");
}
console.log(JsUser.greeting());

JsUser.greeting2 = function(){
    console.log(`Hello JS Users, ${this.full_name}`);
}
console.log(JsUser.greeting2());


