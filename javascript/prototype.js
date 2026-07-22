console.log("prototype.js")
let str = "saliya";
Object.prototype.reverse = function () {
    console.log(this.split("").reverse().join(""));
};
console.log(str.prototype)

Object.prototype.reverse.call(str);
delete Object.prototype.reverse


let s = "pathan";

Object.prototype.transform = function(){
    console.log(this.split("").join("*"));
}

Object.prototype.transform.call(s,"*");