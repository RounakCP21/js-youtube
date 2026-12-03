console.log("1"+2);
console.log(1+"2");
console.log("1"+2+2); // all conversion in string
console.log(1+2+"2"); //first two added and then in string ??

// always use parenthesis () 

console.log("2">1); // ensure data type is same

// console.log(null>0)and null==0 gives false whereas >= gives true 
// this is due to type conversion of == and other > < >= <= operators in == case no type casting happens
// but in other cases its null -> 0

console.log("2"===2); //strict checking , checks data types too

/*
primitive(call by value - not original reference memory is gievn access) - string , number , boolean 
null , undefined ,symbol,BigInt

non primitive (call by reference ) - arrays , objects , functions 

symbol definition 
const id=Symbol('123')
const anotherID=Symbol('123')
console.log(id===anotherID)

bigInt representation = 345272727882838239299n





*/

// primitive type - stack memory- copy
// non primitive - heap memory-reference ID

/*
    
*/
let user1={
    email: "user@google.com",
    upi: "userbyl"
}

let user2=user1

user2.email="biswas@apple.com"

console.log(user1.email);
console.log(user2.email);

// valye is same biswas@apple.com hence it proves that orignal value is changed




