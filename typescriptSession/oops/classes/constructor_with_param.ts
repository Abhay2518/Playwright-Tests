// In this instead sending empID each time in object we declare it and call through constructor 

class Emplo{

    // declare variable to store common parameter 

    empID:number;

    // constructor method to upate employee ID

    constructor(id:number){                  // that id parameter we need to pass throgh object  ==> let em = new Emplo(1234)

        this.empID=id    // we update the empID with id using this keyword; that means it refer to the object
    }

     // method 1

    PrintEmpoyeeDetail(empName:string) {
        console.log("Employee id is: ",this.empID) 
        console.log("Employee project is: ",empName)             
    }

    // method 2
    PrintEmpoyeeProjects(empProject:string) {
        console.log("Employee id is: ",this.empID) 
        console.log("Employee project is: ",empProject)             
    }

    // method 3

    PrintEmpoyeeRole(empRole:string) {
        console.log("Employee id is: ",this.empID) 
        console.log("Employee project is: ",empRole)             
    }

}

// create object of class
let em = new Emplo(1234);

// calling method 1

em.PrintEmpoyeeDetail("Abhay")

// calling method 2

em.PrintEmpoyeeProjects("Testing")

// calling method 3

em.PrintEmpoyeeRole("QA")


/* “In my code, I used constructor to set empID once while creating the object, so I don’t have to pass it again and again.
The this keyword refers to the current object and helps me reuse that empID in multiple methods.”
this = current object (em)
*/