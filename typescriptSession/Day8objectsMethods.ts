// session 14 march

interface personinfo {
    name:string,
    age:number,
    empID:number,
    salary:number
    role?:string            // make this as optonal parameter bcz we will add this later directly in object 
}

let person:personinfo={                 // its object of interface personinfo
name:"Abhay",
age:45,
empID:1,
salary:50000
}

//1. access data from object ==> syntax:::::: objectname.key or objectname["keyname"]

console.log(person.name)
// another way
console.log(person["age"])


// 2. Add new property to object ==> define role key in interface 

person.role="QA Engineer";
console.log(person["role"])

// 3. update role to SDE i.e update the existing property
person.role="SDE";
console.log(person["role"])


// 4. delete existing property of object

delete person.age              // delete is function that delete the property
console.log(person["age"])


// 5. check whether particular property is available within the object

console.log("empID" in person)   // true
console.log("age" in person)   // false

//7. get all the key of object
console.log(Object.keys(person))

//8. get all the values of object
console.log(Object.values(person))

// 9. get all enteries (key and value) of object
console.log(Object.entries(person))

// 10. Iterate ALL the keys from the array'

console.log("============ Iterate ALL the keys from the array'============================")
for (let key in person)
{
  console.log(key)  // it will print key
  console.log(person[key as keyof personinfo])  // will print value
}

// 11. verify the datatype of particular object
  console.log("type of name is :",typeof person.name)

// 12. merge 2 different object together so first create second interface 

interface projectinfo{
    projectname:string,
    projectID:number

}

let project:projectinfo={
    projectname:"dev",
    projectID:5

}

// merge person and project object 
let merge={...person,...project}
console.log(merge)