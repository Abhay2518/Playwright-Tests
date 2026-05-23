// Inheritance:- 

class class1{

    empName:string="Abhay"
    empID:number= 125
}

class class2 extends class1{

    empSal:number=51200;
}

class class3 extends class2{

    emplocation:string="pune";
}





/* create obj of child class ==> So we have use extends parent class with child so we can access prop of both class with 
single object of child class */


let cl= new class2();

// access properties of parentclass

console.log(cl.empName)
console.log(cl.empID)

// acces properties of childclass

console.log(cl.empSal)




// Multi level inheritance ========================================

// Now in multilevel inheritance we can create obj of class 3 and access prop of class 1 and 2 and 3 also 

let cl3=new class3()

console.log(cl3.empName)
console.log(cl3.empID)

// acces properties of childclass

console.log(cl3.empSal)
console.log(cl3.emplocation)




// Heirarchy ==>

class A {
  name = "Shital";
}

class B extends A {
  age = 25;
}

class C extends A {
  city = "Delhi";
}

let classC= new C()     // it can access prop of class A and itself class 
console.log(classC.city)
console.log(classC.name)

