const fs = require("fs");
//filesystem
//external libar


fs.readFile('roster.txt','utf-8',function (err,data){
    console.log(data);
})
   let i =0;
let a =0;
for(i = 0;i<10000000;++i){
    a++;
}
console.log("Hello there")

for(i = 0;i<100000000;++i){
    a++;
}
console.log("Hello there2")


/*
A 
 B 
 C 
 if at A the thread is sent for callback / context switch / somethign to be resolved
 then it will first executre / work on B -> C and even if A has returned back then too A will wait 
*/