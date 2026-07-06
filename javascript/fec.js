console.log("Global execution context starts")
var globalVariable="I am a global variable"
console.log(globalVariable)
console.log(greet())
greet()
console.log("global execution context end")
//function declaration
function greet(){
    var name='Hastag'
    console.log("Inside global function")
    //by default it return undefiNED
}
