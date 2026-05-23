/*
Assignment: Write a program to perform the following tasks:
1. Count the total number of words in the sentence.
2. Print the sentence words in reverse order.
3. Convert the first character of each word to uppercase and print original sentence

String sentence = "Java programming is fun and challenging";
*/

function stringAssignment(){

    let sentence:string= "Java programming is fun and challenging";

    // 1. Count the total number of words in the sentence.

    console.log("length of sentence: ",sentence.length)

    // 2. Print the sentence words in reverse order.

    let reverese:string=""

    for (let i=sentence.length-1; i>=0; i--){

        reverese=reverese+sentence.charAt(i)
    }
    console.log(reverese)

    // 3. reverse the word 

    // 1. Count words
    let words = sentence.split(" ");                // ["Java", "programming", "is", "fun", "and", "challenging"]
    console.log("Total words:", words.length);

    // 2. Reverse words
    let reversedWords = words.reverse().join(" ");             // ["challenging", "and", "fun", "is", "programming", "Java"]   // join:- "challenging and fun is programming Java"
    console.log("Reversed sentence:", reversedWords);


    // 4. Convert the first character of each word to uppercase and print original sentence

// Break sentence into array:
    let word= sentence.split(" ")

// Empty string → we will build final output here    
    let result = "";

// loop
    
    for (let j=0; j < word.length;  j++){
        let eachword=word[j]

        result= result + eachword.charAt(0).toUpperCase() + eachword.slice(1) + " ";

    }
    console.log(result.trim());   // trim=> Removes extra space from start/end
}
stringAssignment()