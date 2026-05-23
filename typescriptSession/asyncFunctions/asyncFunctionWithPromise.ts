// Asynchronous function with promise that is returning either resolve(fulfill the promise) or reject (unable to fulfill)


// normal function to generate random number 

function normalfunction():number{
    const randomnumber= Math.random()
    console.log(randomnumber)
    return randomnumber;

}


// asychronous function with promise to generate random number greater than 0.5 ==> in the we have to return promise 

function asyncfunctionwithpromise():Promise<string>{
    return new Promise((resolve,reject)=>{                          // if resolve the return promise otherwise reject
        const random= Math.random();

        if (random>0.5)
        {
            resolve(`random number ${random} is than 0.5`)
        }
        else{
            reject(`random number ${random} number is less than or equal to 0.5`)
        }


    })


}

// calling normal fnction 

normalfunction()

// calling async function with promise ==> in this we need to give some time to fulfill the promise

async function main() {
    try {
        const result = await asyncfunctionwithpromise();
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

main();


// async function with timeout (it will execute after 3 second if we add 3second timeout)


function asyncfunctionwithTimeout():Promise<string>{
    return new Promise((resolve,reject)=>{                          // if resolve the return promise otherwise reject
        const random= Math.random();
        
        setTimeout(() => { 
            if (random>0.5)
            {

              resolve(`random number ${random} is than 0.5`)
            }
        
        else{
            reject(`random number ${random} number is less than or equal to 0.5`)
        }
        }, 3000);
    })

}
async function main2() {
    try {
        const result = await asyncfunctionwithTimeout();
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

main2();