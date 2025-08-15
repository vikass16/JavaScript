

// Immidiatrely invoked function expressions (IIFE)

(function chai(){
    console.log(`DB Connected`); 
})();
// There must be a ; after first iife function

(() => {
    console.log(`Database connected`);
    
})();

((user) => {
    console.log(`Database connected ${user}`);
    
})('vikas')