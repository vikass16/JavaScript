const month = 3

switch (month) {
    case 1:
        console.log("january");
        
        break;
    case 2:
        console.log("February");
        
        break;
    case 3:
        console.log("March");
        
        break;
    case 4:
        console.log("April");
        
        break;
    case 5:
        console.log("may");
        
        break;

    default:
        console.log("Default case!!!");
        
        break;
}


// ========================= True and false together =======================

const userEmail = "vk@email.org"
if(userEmail){
    console.log("Got user Email");

}else{
    console.log("Don't have user Email");
    
}

// falsy values
// false, 0 , -0, BigInt On, "", null, undefined, NaN

// truthy values
// "0", 'false', " ", [], {}, function(){}


// ========================== Ternary operator =============================
//   condition ? true : false