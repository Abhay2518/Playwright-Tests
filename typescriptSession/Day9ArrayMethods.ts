// Array==> it is a collection of multiple values

// 1. Create an array

let fruit:string[]=["Apple","Kiwi","banana","grapes","pineapple","Gauva","Mango"]
let prices:number[]=[50,100,150,200,250,300,350]

let fruitandprices:(string | number)[]= ["Apple",100,"Banana",50,"cherry",60]

// 2. Access element from the array
console.log(fruit[0])  // Apple
console.log(fruit[1])  // KIWI

// 3. Adding additional value to the existing array at the end 

console.log("Adding additional value to the existing array at the end ")
fruit.push("Avacoda")
console.log(fruit)

// 4. Adding additional value to the existing array at the end 

console.log("Removing existing value from the array at the end ")
fruit.pop()
console.log(fruit)   // Avacoda will removed 

// 5. Adding additional value to the biginning of the array 
console.log("Adding additional value to the biginning of the array ")
fruit.unshift("orange") 
console.log(fruit)   // orange will add at start

// 6. Adding additional value to the existing array at the end 

console.log("remove existing value from the array at the start ")
fruit.shift()
console.log(fruit)   // orange will removed 

// 7. Add or remove or more values within array  from specific index 
console.log("Add or remove or more values within array  from specific index ")

// syntax::::  arrayname.splice(startIndex, deleteCount, newValue1, newValue2...)

console.log(" at index 1 add watermelon without removing any element ")
fruit.splice(1,0,"watermelon")  // at index 1 add watermelon without removing any element
console.log(fruit)

console.log("Remove value from specific index===> o/p watermelon will remove")
fruit.splice(1,1)
console.log(fruit)   // watermelon will remove

console.log("Replace value at specific index ")

fruit.splice(2,1,"blueberry")  
console.log(fruit) // instead banana the blueberry will be added

// 8. create a new array by extracting the portion of existing array 
// syntax:: arrayname.slice(startIndex, endIndex)

console.log("create a new array by extracting the portion of existing array ")

let extractArray:string[]= fruit.slice(1,4)
console.log("new extracted array from index 1 to 4 :",extractArray)

// 9. merge two or more array and create a new array 

console.log("merge two or more array and create a new array ")

let vegetable:string[]= ["Tomato","Potato","Onion"]

// create one array and perform concatination on it 

let fruitsAndVegetables:string[]= fruit.concat(vegetable)    

console.log(fruitsAndVegetables)


// 10. Find the index of a specific value within the array
console.log("Find the index of a specific value within the array")

console.log("Index of banana is :",fruit.indexOf("Mango"))
console.log("Index of mumbai is :",fruit.indexOf("mumbai"))   // it will give -1 bcz its not present in the array

// 11. iterate all values of array  using for loop 

console.log(" iterate all values of array  using NORMAL for loop ")
for (let i=0; i<fruit.length;i++)
{
    console.log(fruit[i])
}


console.log(" iterate all values of array  using fpr in loop ")

for (let f of fruit)
{
    console.log(f)
}



// 12. reverse the value in the array
console.log("reverse the value in the array")
console.log(prices)

let reversePrices:number[]= prices.reverse();

console.log("reverse price array: ",reversePrices)

//13. sort value within the array (ascending or descending)

console.log("sort value within the array in ascending")

console.log(prices.sort((a,b)=>a-b))   //ascending order
  
console.log("sort value within the array in descending")

console.log(prices.sort((a,b)=>b-a))   // descending order