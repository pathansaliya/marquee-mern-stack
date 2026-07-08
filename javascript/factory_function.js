// function createPerson(name,age){
//     return{
//         name:name,
//         age:age,
//         greet(){
//             console.log(`hello,i am ${name} and my age is ${age}`)
//         }
//     }
// }
// let saliya=createPerson('saliya',20)
// console.log(typeof saliya)
// saliya.greet()


//constructor
// function Dog(name,breed,age,weightinKgs){
//     this.name=name;
//     this.breed=breed
//     this.age=age
//     this.weightinKgs=weightinKgs
//     this.eat=function(){
//         console.log("Chomp")
//     }
//     this.bark=function(){
//         console.log("woof!")
//     }
// }
// const dogTheMarley=new Dog("marlie","pit",3,30)
// console.log(dogTheMarley)


function student(enrollment,name,email,phone,course,address,year){
    this.enrollment=enrollment
    this.name=name
    this.email=email
    this.phone=phone
    this.course=course
    this.address=address
    this.year=year
    this.updateName=function(name){
        console.log(`updated name: ${name}`)
    }
    this.updateEmail=function(email){
        console.log(`updated email: ${email}`)
    }
    this.updatePhone=function(phone){
        console.log(`updated phone: ${phone}`)
    }
    this.updateAdress=function(address){
        console.log(`updated address: ${address}`)
    }
    this.updateCourse=function(course){
        console.log(`updated course: ${course}`)
    }
    this.updateyear=function(year){
        console.log(`updated year: ${year}`)
    }
}
const saliya = new student(
    24,
    "Saliya",
    "abc@gmail.com",
    "9876543210",
    "CSE",
    "Chistiya Nagar"
);

console.log(saliya);
saliya.updateName('pathan')
saliya.updateEmail('def@gmai.com')


//generator funtion
