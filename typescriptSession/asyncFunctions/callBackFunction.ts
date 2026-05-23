function sumofNumbers(input: number): number {
    let sum = 0;  // move inside function

    for (let i = 1; i <= input; i++) {
        sum = sum + i;
    }

    return sum;
}

// execution
console.log("Start the program");
console.log("step 1 executed");
console.log("step 2 executed");

// we will add timeout to this code bcz its taking long time so we can execute other steps
// now after executing all steps the result will print 
// we can use this only if there is no dependecy of other steps to this 
// after all execution it will take 3 second and get executed


setTimeout(()=>{
    let result1 = sumofNumbers(10000000000);
console.log("step 3 executed and result is", result1);
},3000)

console.log("step 4 executed");
console.log("step 5 executed");
console.log("End of the program");





// another example of callback function using callback keyword

function greet(name: string) {
    console.log("Hello ", name);
}

function processUser(callback: (name: string) => void) {
    const userName = "Shital";

    // calling the callback
    callback(userName);
}

processUser(greet);

// example 3

function customerNotification() {
    console.log("📞 Customer: Your food is ready!");
}

function restaurant(callback: () => void) {
    console.log("👨‍🍳 Restaurant: Preparing food...");

    // simulate delay (like cooking time)
    setTimeout(() => {
        console.log("✅ Restaurant: Food is ready");

        // calling customer (callback)
        callback();
    }, 2000);
}

// placing order → passing callback
restaurant(customerNotification);