///global variables in js -NO WINDOW
// __dirname= path to current folder
// __filename= file name
// require - function to use modules(CommonJS)
//module -info about current module (file)
// process- info about env where the program is being executed 
// console.log(require);


// const timerID= setTimeout((user)=>{
//     console.log(`Hello beta ${user}`);
    
// }, 10000, "Mateen Hassan")

// // Syntax: setInterval(callbackFunction, intervalInMilliseconds, param1, param2...)
// let count = 0;
// const intervalId = setInterval(() => {
//   count++;
//   console.log(`Counter: ${count}`);
  
//   // Stop the loop when conditions are met
//   if (count === 5) {
//     clearInterval(intervalId); 
//     console.log("Loop stopped.");
//   }
// }, 1000); // Repeats every 1 second


// modules in js

//we have to split the code in modules 


let names= require('./names')
let sayhi=require('./functions')
require('./function')

sayhi('Mateen') 

console.log(names)


//os modules

// const os= require('os');

// const user= os.userInfo();
// console.log(user)

// // method returns the system uptime in seconds

// console.log(`the system is up for ${os.uptime()} seconds.`)
// const obj={
//     name: os.type(),
//     release: os.release(),
//     total: os.totalmem(),
//     freemem: os.freemem()
// }
// console.log(obj)

// path module

// const path= require('path');

// console.log(path.sep)


// const filePath= path.join('/first','second','test.txt');

// console.log(filePath);

// const base= path.basename(filePath);
// //it will show the base file name of the desired file path
// console.log(base)

// const resolve= path.resolve(__dirname, 'first','second','test.txt')

// console.log(resolve);

// const {readFileSync, writeFileSynce}= require('fs');

// const readData= readFileSync('./first/second/test.txt','utf8')
// const readDataa= readFileSync('./first/second/new.txt','utf8')

// console.log(readData,readDataa);

// const fs=require('fs');
// let writeFile= fs.writeFileSync

// writeFile('./first/second/result-sync.txt',
//    `Here is the result methon ${readData},${readDataa}.`,
//    {flag: 'a'}
// )

/// fs module async
const fs= require('fs');

const readData= fs.readFile;
const writeData=fs.writeFile;
//  const readData= readFileSync('./first/second/test.txt','utf8')
//  const readDataa= readFileSync('./first/second/new.txt','utf8')

//  console.log(readData,readDataa);

//  const fs=require('fs');
// let writeFile= fs.writeFileSync

// writeFile('./first/second/result-sync.txt',
//     `Here is the result methon ${readData},${readDataa}.`,
//     {flag: 'a'}
//  )

// readData('./first/second/test.txt','utf8',(err, result)=>{
// if(err){
// console.log(err)
// return
// }

// const first= result;
// readData('./first/second/new.txt','utf8',( err, result )=>{
// if(err){
// console.log(err)
// return;
// }
// const second= result;
// writeData('./first/second/new-result.txt',`Here is the result combined ${first}, ${second}.`,(err,result)=>{
//    if (err) {
//       console.log(err);  
//    }
//    console.log(result)
// })
// })
//  })
