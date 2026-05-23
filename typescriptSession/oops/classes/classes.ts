class Employee{
    // define data

    empID:number=12;
    empName:string= "Abhay"
    empLocation:string= "Pune"

    // create function which show employee data 

    showData() {
        console.log(`Employee id is ${this.empID}`) 
        console.log(`Employee name is ${this.empName}`)
        console.log(`Employee location is ${this.empLocation}`)        
    }

}

// create object of class
const e = new Employee();

// call functio
e.showData();

// call data using object

console.log(e.empID)