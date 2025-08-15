
// for of 
// [" "," "," "]
// [{}, {}, {}]

const arr = [1,2,3,4,5]

for (const i of arr) {
    console.log(i);   
}

const greeting = "Hello JavaScript"
for (const greet of greeting) {
    console.log(`Each char is ${greet}`);  
}

// Maps

const map = new Map()

map.set('IN',"INDIA")
map.set('USA',"United States of America")
map.set('LONDON',"UNITED KINGDOM")
map.set('ARG',"ARGENTINA")
console.log(map);



// ======================= Objects =======================

const myObject ={
    js: "javaScript",
    jv:"Java",
    py:"python",
}
for (const key in myObject) {
    console.log(`${key} shortcut is for ${myObject[key]}`);
    
}

// =========================== key & value =====================================

// const programming = ["js","java","ruby","html","css","cpp"]
// for (const key in programming) {
//     console.log(programming[key]);
    
// }


 const coding = ["js","java","ruby","html","css","cpp"]
// coding.forEach( function (item) {
//     console.log(item);
    
// } )


coding.forEach( (item, index, arr) => {
    console.log(item, index, arr);
    
})


// ===== important =======
const myCoding = [
    {
        langaugeName: "JavaScript",
        langaugeFileName: ".js"
    },
    {
        langaugeName: "Java",
        langaugeFileName: ".class"
    },
    {
        langaugeName: "Python",
        langaugeFileName: ".py"
    }
]
 
// myCoding.forEach( (item) => {
//    console.log(item.langaugeName+item.langaugeFileName);
   
// })

// -----------------------------------------------------------------

const nums = [1,2,3,4,5,6,7,8,9.10]
//const newNum = nums.filter((nums) => nums > 4) both are same but in {} we have to write return 
const newNum = nums.filter((nums) => {
    return nums > 4
})
console.log(newNum);


// ========================================================================

const myNums = [1,2,3]
// const myTotal = myNums.reduce(function (acc, currentVal){
//     console.log(`acc: ${acc} and Current value : ${currentVal}`);
//     return acc+currentVal
// },0)

const myTotal = myNums.reduce((acc,curr) => acc+curr,0)
console.log(myTotal);

const shoppingCart = [
    {
        itemName : "Java Course",
        price : 12455
    },
    {
        itemName : "JavaScript Course",
        price : 19485
    },
    {
        itemName : "Python Course",
        price : 84616
    },
    {
        itemName : "ML Course",
        price : 74289
    }
]

const priceTopay = shoppingCart.reduce((acc,item) => acc+item.price , 0)
console.log(priceTopay);



