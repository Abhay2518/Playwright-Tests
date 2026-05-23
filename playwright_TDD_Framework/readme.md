# framework design step by step

## 1. creating a new local working directory within working space
 local working dierctory :- playwright_TDD_Framework
 cmd to change directory : cd playwright_TDD_Framework

## 2. Install necessary dependencies based on our project requirement 

    1. playwright: npm init playwright@latest  ==> for web/API automation 
    2. typescript: npm install typescript  ==> programming lang
    3. ts-node: npm install ts-node ==> to run ts programs with node js
    4. types/node: npm install @types/node   ==> file handling and command line execution
    5. postgress DB: npm install pg @types/pg   ==> it will install libraries required to connect with your database
    6. excel :  npm install xlsx    ==> to use excel data 
    7. pdf file:  npm install pdf-parse  == to use pdf files
    
## 3. setup global configurations
    
    1. add ts config ==> npx tsc --init
    2. add project configurations: 
     
     package.json ==> "type":"module"

    3. add typescript configurations to import libraries

     tsconfig.json ==>
    "noEmit": true,    // avoid creating js file 
    "allowImportingTsExtensions": true,   // allow importing libraries

## 4. adding folder structure to maintain different component of framework

1.   config ==> to store configuration details of UI, API and DB
    Example:- Application URL, credentials, DB connection details 
  
2.  testdata ==> ui/api/db   ==> data.json

    to store test data related to the each test script w.r.t UI/API/DB/AI

3. Screenshots ==> 
    
    to store screenshot captured during test failures

4. files ==> 
    
    to store flat files related to automation like excel, pdf, img etc..

5. utiles ==>
    
    to maintain helper utility method for framework
    example: Excel reader, pdf reader 

6. commons ==> ui/db/api  => commons.ts    
    
    to maintain all the common methods 

7. page object model  ==> page-elements/ page-steps

   to maintain page-wise elements and steps to implement pom

 
8. tests ==>

   to maintain test scripts

