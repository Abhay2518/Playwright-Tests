class Parent{

    // parent class value
    course:string="JS"

    printProject(){
        console.log("ABC Project")
    }
}

class child extends Parent {

    // child class value

    course: string= "TS"
    
    printProject(){
        console.log("XYZ Project")
    }

    printcourse(course:string){

        console.log("course name is:",course)   // it will call name we pass in the object
        console.log("course name is:",this.course)   // it will call the name that passed in current class that is child class

        // we cant use super keyword to call data in parent class we can only call methods 
        // We can’t use super for variables because variables belong to the object (this), not the parent class directly

        super.printProject();  // calling parent class method using super keyword
        this.printProject();    // calling proj of current class that is child
    }

}

let obj= new child()
obj.printcourse("playwright")
