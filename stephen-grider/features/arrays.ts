//======================Type Inference with Arrays=========================
const carmaker = ["Toyota", "Honda", "Ford", "Chevrolet", "Nissan"];
const dates = [new Date(), new Date()];

const carByMakeString = [
  ["Toyota", "Camry"],
  ["Honda", "Civic"],
  ["Ford", "Mustang"],
];

const carByMake = [
  ["Toyota", "Camry", 2020],
  ["Honda", "Civic", 2019],
  ["Ford", "Mustang", 2021],
];

//======================Type Annotations with Arrays=========================
const carmaker1: string[] = [];
const dates1: Date[] = [];

const carByMakeString1: string[][] = [];
const carByMake1: (string | number)[][] = [];

//======================Why Typed Arrays?============================

//===========Type Inference when extracting values from an array========
const car1 = carmaker[0];
const myCar = carByMake[0][1];

//======================Adding Incompatible Values to an Array=========================
//carmaker.push(100); // Error: Argument of type 'number' is not assignable to parameter of type 'string'.

//===============Flexible Arrays: Multiple Typed Arrays=====================================

//type inference
const importantDates = [new Date(), "2023-01-01"];
const importantDates2 = [new Date()];//solving the issue with type annotations below

//type annotations
const importantDates1: (Date | string)[] = [];
