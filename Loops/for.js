
for (let i = 0; i < 10; i++) {
    const element = i;
    if(element == 5){
        console.log("Five is best number");
        
    }
    console.log(element);
}

for (let i = 1; i <= 5; i++) {
    console.log(`Table of : ${i}`);
    
    for (let j = 1; j <= 5; j++) {
       //console.log(`Inner loop value ${j} and inner loop ${i}`);
       console.log(i+' * '+j+' = '+ i*j);
       
    }
    
}



let array = ["IronMan","Thor","Steve"]
console.log(array.length);

for (let i = 0; i < array.length; i++) {
    const element = array[i];
    console.log(element);
    
}

// =================== break and continue =======================

for (let i = 1; i <= 5; i++) {
    const element = i;
    if(i == 5){
        console.log("Five is detected");
        break;
    }
    console.log(element);
    
    
}