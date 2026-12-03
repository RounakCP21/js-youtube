 const name="rounak"
 const count=60

 // dont use + for string concatination

console.log(`hello ny name is ${name} and my repo count is ${count}`);

 const gamenname=new String('fcmobile')

 /*
 if we do the same in a web console it will give a unique index format
 of a string which is not a array but is an object they are
 key value pairs
 there are multiple methods under prototype 
 */

console.log(gamenname[2]);
console.log(gamenname.__proto__); // returns an object 

console.log(gamenname.toUpperCase()); //without parenthesis it points to a reference

const s1=" rounak   "
console.log(s1.trim());

// url trimming

const url="https://rounak/rounak%20biswas" //url encoding " "->%20

console.log(url.replace('%20','-'));





