let promise=new Promise((resolve,reject)=>{
    let x=true;
    if(x){
        resolve("data feched")
    }else{
        reject("failed")
    }
})
promise.then((result)=>{
    console.log(result)
}).catch((error)=>{
    console.log(err)
})

function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("data fetched...");
        }, 2000);
    });
}
async function show() {
    console.log("waiting");
    let x = await getData();
    console.log(x);
    console.log("hello");
}
show();

//setTimeout function
// console.log("start")
// setTimeout(()=>{
//     console.log("saliya")
// },3000)
// console.log("end")

//setinterval
// let timer=setInterval(()=>{
//     console.log("saliya")
// },2000)
// console.log("timer started")
// setTimeout(()=>{
//     clearInterval(timer)
// },5000)
// console.log("Completed")

function execute(callback) {
    console.log("Before callback");
    callback();
    console.log("After callback");
}
execute(function () {
    console.log("Callback is executed");
});


// let arr =new Array([12,34,1,45,21]);



// Important Array Methods
// 0. ForEach()
// 1 .Map()
// 2. Filter(0)
// 2.1 Find()
// 3 Slice()
// 4 Splice()
// 5. reduce()

// forEach()
// It is used to iterate over the elements of an array AND return type is 'undefine

// console.log(arr.forEach((value)=>{
//     console.log(value*3)
// }))

// Map() 
// It is used to iterate and transform  and 
//return a new array

// console.log(arr.map((el)=>{
// return el*2
// }))


// Find

// Iterate over the elements and return the first macthing
// element from the specified condition ELSE undefined
// console.log(arr.find((el)=>el===4))

//Filter() 
// Iterate over the elements and return the all the  
//macthing
// element in new array from the specified condition ELSE []
let arr =[1,2,4,1,5,6];
//  console.log(arr.filter((el)=>el===34)) //[]



// Reduce 
// It return a single value by applying callback fun. 
// with  two arguments accumulator , and current
console.log(arr.reduce((acc,curr)=>acc+curr,100))



// String and Arrays
// 6. startWith()
// 7. endsWith()
// 8 .replace()
// 9  replaceAll()
// FlatMap()
// Map
//