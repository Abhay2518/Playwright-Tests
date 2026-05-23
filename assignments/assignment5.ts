/*
Assignment (Conditional Statements & Loops)

Employee Table
S.No Name Base Salary Experience (Years) Year-End Rating (Out of 5)
1 Alice Johnson 75000.0 5.1 4.2
2 Bob Smith 68000.0 3.2 3.8
3 Carol Davis 82000.0 7.1 4.5
4 David Brown 90000.0 10.2 2.5
5 Eva Green 60000.0 2.4 3.5

Hike

Rating %      of base Salary as variable pay    Bonus
> =4.0        15.0                              1500
>=3 && < 4    10.0                              1200
< 3.0 3.0     300

Extra Perks
Employees with Experience >= 5 Years get extra Reward of 5000;

There are 5 Employee records. Now Calculate the Hike percentage of each Employee and store the
Values in Map with EmployeeName and HikePercentagevalue and Print them.

Hike = ( Base Salary * variable pay % ) + Bonus + Reward ;
Hike % = Hike / Base Salary .
*/

const employees:any[] = [
  { name: "Alice Johnson", baseSalary: 75000, experience: 5.1, rating: 4.2 },
  { name: "Bob Smith", baseSalary: 68000, experience: 3.2, rating: 3.8 },
  { name: "Carol Davis", baseSalary: 82000, experience: 7.1, rating: 4.5 },
  { name: "David Brown", baseSalary: 90000, experience: 10.2, rating: 2.5 },
  { name: "Eva Green", baseSalary: 60000, experience: 2.4, rating: 3.5 },
];

// create var to store results 
const hikeMap: Map<string, number> = new Map();

for (const e of employees)
{
    let variablePercent:number=0;
    let bonus=0
    let reward=0

    if (e.rating>= 4.0){
        variablePercent = 0.15;
        bonus = 1500;
    } 
    else if (e.rating >= 3 && e.rating < 4){
    variablePercent = 0.10;
    bonus = 1200;
    }
    else {
    variablePercent = 0.03;
    bonus = 300;
  }
  // extra reward calculation
  if (e.experience>=5){
    reward=5000;
  }

  // Hike calculation
  const hike = (e.baseSalary * variablePercent) + bonus + reward;

  const hikePercent = hike / e.baseSalary;
 
  // Store in Map
  hikeMap.set(e.name, hikePercent);
}
// Print results
hikeMap.forEach((value, key) => {
  console.log(`${key}: ${(value * 100).toFixed(2)}%`)
});
