
// let a = 10
// const b = 20
// var c = 30

if(true){
 let a = 10
 const b = 20
 var c = 30
}
// console.log(a);
// console.log(b);
// console.log(c);

// here above a and b cannot be accessed outside of the block but c can be accessed that is the
// drawback of var variable and we should not use it 

function one(){
    const username ="vikas"
    function two(){
        const website =" YouTube"
        console.log(username);
    }
    //console.log(website); // website cannot be accessed here because of being outside of the block
    two()
}

one()

if(true){
    const username ="vikasss"
    if(username === "vikasss"){
        const website = "Instagram"
        console.log(username+website);
    }
   // console.log(website);
}
//console.log(username);



//==================== important ====================

console.log(addone(5));
function addone(num){
    return num + 1    
}


//console.log(addTwo(3)); // it gives error as cannot access 'addTwo' be fore initialization
const addTwo = function(num){
    return num + 2
}
console.log(addTwo(3));

