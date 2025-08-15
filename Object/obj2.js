// Singleton
const facebook ={}
console.log(facebook);

facebook.id = "18"
facebook.name = "Vikas Kumar"
facebook.isLoggedIn=false
console.log(facebook);

const regularUser = {
    email:"vk@123email.edu",
   fullname: {
        USersFullName:{
            firstName:"Vikas",
            lastName:"Kumar"
        }
    }
}

console.log(regularUser);
console.log(regularUser.fullname.USersFullName);

const obj1 = {1:"a",2:"abs",3:"dce"}
const obj2 = {2:"a",2:"vk"}

// const obj3 = {obj1,obj2}
// const obj3 = Object.assign({},obj1,obj2)
const obj3 = {...obj1,...obj2}
console.log(obj3);


const users=[
    {
     id:12,
     email:"vk@123.com"
    },
    {
     id:12,
     email:"vk@123.com"
    },
    {
     id:12,
     email:"vk@123.com"
    }
]

users[1].email
console.log(facebook);
// console.log(Object.keys(facebook));
// console.log(Object.values(facebook));
// console.log(Object.entries(facebook));


// Object destructuring 
const course={
    coursename : "Js in Hindi",
    price : 999,
    courseInstructor:"Hitesh Chaudhary"
}

const {courseInstructor} = course
console.log(courseInstructor);

const {coursename}=course
console.log(coursename);


