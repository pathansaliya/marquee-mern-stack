// let arr = [1, [2, 3], [4, [5, 6]], [[7, 8]]];

// function flatten(arr) {
//     let result = [];
//     for (let element of arr) {
//         if (Array.isArray(element)) {
//             result = result.concat(flatten(element));
//         } else {
//             result.push(element);
//         }
//     }
//     return result;
// }
// console.log(flatten(arr));
// let arr1=[2,3,4,5,6]
// let result=arr1.map((num)=>{
//     return num*5
// })
// console.log(result)

// let arr2=[20,18,16,22,34,88]
// let ans=arr2.filter((num)=>{
//     return num>20
// })
// console.log(ans)


// let arr3 = [1234, 5, 67, 890, 12, 1];
// arr.sort((a, b) => String(a).length - String(b).length);
// console.log(arr3);

// //find all the number that occurs more than once
// let arr5 = [1, 2, 3, 2, 4, 1, 5, 2, 3];
// arr5.sort((a, b) => a - b);
// let result2 = [];
// for (let i = 0; i < arr5.length - 1; i++) {
//     if (arr5[i] === arr5[i + 1]) {
//         result2.push(arr5[i]);
//         while (i < arr5.length - 1 && arr5[i] === arr5[i + 1]) {
//             i++;
//         }
//     }
// }
// console.log(result2);


// //call() ,apply(),bind()
// let name={
//     firstname:"saliya",
//     lastname:"pathan"
// };
// let name2={
//     firstname:"sachin",
//     lastname:"tendulkar"
// };
// function hey(x){
//     console.log("hello",this.firstname);
//     console.log(x)
// }
// hey.call(name,10)



// function a(a,b){
//     console.log(a+b)
// }
// a.call(10,20) //NAN
// a.call(null,10,20) //30


// function hello(){
//     console.log("hello",this.firstname)
// }
// const fun=hello.bind(name);
// fun()

// let fun1=function(phone,city){
//     console.log(this.firstname+" "+this.lastname+" "+phone)
// }
// fun1.call(name,2131132,"vadodara")



function getData(){
    console.log("fetching data from server...")
}
function mydebounce(call,delay){
    let timer
    return function(...args){
        if(timer){
            clearTimeout(timer);
            let timer=setTimeout(()=>{
                call()
            },delay)
        }
    }
}
let a=mydebounce(getData,5000)
a(4645)

