/*
console.log('hello world');
a = "hello world"
console.log(a);
*/


//Variables 
// 1.var, let*, const
/*
let a = 4;
a = 2;
 console.log(a);
*/


//Data types 
//2. string , no. and boolean 

// let first_name = "harkirat" ;
// let age = 20;
// let married = false;

// console.log("He is "+ first_name +" and his age is " + age + (married?"and is married":" is not married"));

// if(married) console.log("married")
//     else console.log("not married");

// // for(let i =0;i<=10 ; ++i){
// //     console.log(i);
// // }
//  function temp(n){
//     if(n>10) return ;
//     else{
//         console.log(n);temp(n+1);
//     }
//     return ;
// }
// temp(5);




// Complex Primitives
//1. ARRAY 

// let arr = []
// arr = ["hello"]
// for(let i =0;i<=10;++i){
//     arr[i] = i;
// }


// let maxi;
// function max(a,b){
//     if(a>b) return a;
//     else return b;
// }
// for(let i =0;i<=10;++i)
// {
//     maxi = max(maxi,arr[i]);
// }
// console.log(maxi);

//2. OBJECTS 
// let nam  =["ram","shyam","nam"]
// let gen =["male","male","female"] 

// const obj1 = {
//     firstName: "ram",
//     gend: "male"
// }

// console.log(obj1["gend"],obj1["firstName"])


// //array + obj
// const data =[{
//     firstName: "rohit",
//     Gen: "Male",
//     metaData:{
//         age:21,
//         drinks: false
//     }
// }, 
// {
//     firstName:"ron",
//     Gen:"Male",
//     metaData:{
//         age:22,
//         drinks: true
//     }
// },
// {
//     firstName:"gao",
//     Gen:"Female"
// }
// ]

// for(let i = 0;i<data.length;++i){
//     if(data[i]["Gen"]=="Male"){
//         console.log(data[i]["firstName"]);
//         console.log(data[i]["metaData"]["drinks"])
//     }
// }

//Functions and callbacks ->
// //
// function sum(a,b,f){
//     let result = a+b;
//     console.log(f);
//     return f(result);
// // }


// function add4(n) {console.log(n+4);}

// //func to call -> call back -> me passing function as an arguement is a callback
// sum(2,2,function(n){
//     console.log(n+2);
// });
 

//---------------------------------

//async function 
//eg:- set timeout 

// function sum1(a,b){
//     console.log(a+b);
    
// }
// function sum(){
//     sum1(2,2);
// }

// setTimeout(sum,1000*1)
// console.log("Hello sukumar");



///PROMISES  

//ugly way to write 
// const fs = require('fs');

// function sread(cb){
//     fs.readFile("roster.txt","utf-8",function(err,data){
//         cb(data);
//     });
// }
// function onDone(data){
//     console.log(data);
// }

// sread(onDone);


//#CLEAR WAY TO WRITE
// const fs = require('fs');

// function sread(){
//     console.log("func call hue bc");
//      return new Promise(function(resolve){ //an instance of promise (object of promise class)
//         console.log("inside promise");
//     fs.readFile("roster.txt","utf-8",function(err,data){
//         console.log("before resove");
//         resolve(data);
//     })
// })
// }
// function onDone(data){
//     console.log("data big data")
//     console.log(data);
// }

// console.log("ab toh maine start kiya hai")
// let a = sread();
// // a.then(onDone);
// a.then(onDone);
// console.log("sep");
// console.log(a);


//--------------------------------------

//PRomise class
// let d = new Date();
//  console.log(d.getDate());

//=> pending , resolved , rejected
let d = new Promise(function(resolve){
    setTimeout(function(){
    resolve('foo')
    },1000)
   
}); 
function cb(){
    console.log(d);
}
d.then(cb);
console.log(d);
console.log(d);
d.then(cb);
// console.log(d);

