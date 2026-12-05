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
