// console.log('First')

// setTimeout(()=>{
//     console.log('First timeout')

//     setTimeout(()=>{
//         console.log('Nested timeout')
//     },2000)
// },2000)

// setTimeout(()=>{
//     console.log('Second timeout')
// },2000)

// console.log('Last')

const fs = require('fs');
console.log('Start reading a file');
fs.writeFileSync('test.txt','Hello Node JS');
setTimeout(()=>{
    console.log('timeout');
},1000);
fs.readFile('test.txt','utf8',(err, data)=>{
    console.log(`File read: ${data}`);
});

console.log('Synchronous code finished');