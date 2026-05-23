class Employees{


     // method 1

    PrintEmpoyeeDetail(empID:number,empName:string) {
        console.log("Employee id is: ",empID) 
        console.log("Employee project is: ",empName)             
    }

    // method 2
    PrintEmpoyeeProjects(empID:number,empProject:string) {
        console.log("Employee id is: ",empID) 
        console.log("Employee project is: ",empProject)             
    }

    // method 3

    PrintEmpoyeeRole(empID:number,empRole:string) {
        console.log("Employee id is: ",empID) 
        console.log("Employee project is: ",empRole)             
    }

}

// create object of class
let emp = new Employees();

// calling method 1

emp.PrintEmpoyeeDetail(11,"Abhay")

// calling method 2

emp.PrintEmpoyeeProjects(11,"Testing")

// calling method 1

emp.PrintEmpoyeeRole(11,"QA")

