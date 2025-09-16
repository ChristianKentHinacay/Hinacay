const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  },
};

const grades = [75, 80, 90];
const Allstudent=[...sectionA,  ...sectionB,  "Faith"];
console.log(Allstudent);
const{brand, model, year, owner: { name,age } } =car;
console.log(`Car: ${brand}  ${model} (${year})`);
console.log(`Owner: ${name}, age:  ${age}`);
console.log("Updated Grades:",grades.map(grade => grade +5)); 