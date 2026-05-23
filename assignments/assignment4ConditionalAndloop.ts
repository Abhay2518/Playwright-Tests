/*
Bank Transactions
Positive value refers Credit and Negative refers Debit Transaction
Transactions Amount
1 50000
2 -2000
3 3000
4 -15000
5 -200
6 -300
7 4000
8 -3000
First Store all the transactions in any data structure of Your Choice from collections, and by using
Loops and conditional statements
1. Print total number of credit and debit transactions completed
2. Print the total amount credited and debited in account
3. Print total amount remaining at the end in Bank Account
4. If any transaction limit exceeds +/- 10000 then print the message “Suspicious credit/ debit
Transaction with Amount” and also print total number of suspicious transactions
*/

let transactions:number[] = [50000, -20000 ,3000, -15000, -200, -300, 4000, -3000] 

let creditCount = 0;
let debitCount = 0;

let totalCredit = 0;
let totalDebit = 0;

let balance = 0;

let suspiciousCount = 0;

for (let t of transactions)
{
   if (t>0)
   {
     creditCount++
     totalCredit=totalCredit+t;
   }
    else {
    debitCount++;
    totalDebit = totalDebit+ t;
    }

    // balance amount

    balance=balance+t;
    
    // suspicious transaction
    if (t > 10000 || t < -10000) {
    console.log("Suspicious transaction with amount:", t);
    suspiciousCount++;
  }
}
// Outputs
console.log("Total Credit Transactions:", creditCount);
console.log("Total Debit Transactions:", debitCount);

console.log("Total Credited Amount:", totalCredit);
console.log("Total Debited Amount:", totalDebit);

console.log("Final Balance:", balance);

console.log("Total Suspicious Transactions:", suspiciousCount);