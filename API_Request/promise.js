const promiseOne = new Promise(function(resolve, reject){
    setTimeout(function(){
       console.log("Async task is Completed");
       resolve()
    },1000)

})

promiseOne.then(function(){
    console.log("Promise Consumed");
    
})

//------------------------------------------------------------------------------

new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve()
    },1000)
}).then(function(){
    console.log("Async resolve 2");
    
})

//---------------------------------------------------------------------------------

const promiseThree = new Promise(function(resolve,reject){
      setTimeout(function(){
        console.log("Resolve Promish 3");
        resolve({username:"vikas", email:"vik@123email.com"})
        
      },1000)
}).then(function(user){
    console.log(user);
    
})

//----------------------------------------------------------------------------------------------
const promishFour = new Promise(function(resolve,reject){

    setTimeout(function(){
        let error = false
        if(!error){
            resolve({username:"vikas",password:"vk@18.com"})
        }else{
            reject('ERROR: something went wrong')
        }
    },1000)
})
promishFour.then((user) => {
    console.log(user);
    return user.username    
}).then((username) => {
  console.log(username);
}).catch(function(error){
    console.log(error);
    
}).finally(()=>{
    console.log("The Promise is either Resolve or Rejected");    
})



// ---------------------------------------------------------------------------------------
const promiseFive = new Promise(function(resolve,reject){
    setTimeout(function(){
      let error = true
      if(!error){
        resolve({username:"viiiii",password:"3wcn3er"})
      }else{
        reject('Error : handling bad request')
      }
    },1000)
})

async function consumePromiseFive(){
    try{
        const response =  await promiseFive
        console.log(response);
    } catch(error){
        console.log(error);
        
    }
}
consumePromiseFive()

//----------------------------------------------------------------------------------

// async function getAllUsers() {
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')
//         const data = await response.json()
//         console.log(data);
        
//     } catch (e) {
//         console.log("error : ",e);
        
//     }
// }getAllUsers()

// same as above method but using .then not using async

fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
    return response.json()
}).then((data)=>{
    console.log(data);
})
.catch((error)=>console.log(error))  // we don't need to call any functoin here here , becuase we fetched directly