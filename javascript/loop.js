let arr=["Apple","Mango","Grapes"]
for (const element of arr) {
    console.log(element)
}
for (const key in arr) {
console.log(`key: ${key}-value: ${arr[key]}`)
}
let person={
    name:'saliya',
    age:12,
    pincode:32121
}
for (const key in person) {
console.log(`key: ${key}-value: ${person[key]}`)
}

console.log(typeof person) //object
const stringifiedObject=JSON.stringify(person)
console.log(typeof stringifiedObject)
const parsedObject=JSON.parse(stringifiedObject)
console.log(typeof stringifiedObject) //string

