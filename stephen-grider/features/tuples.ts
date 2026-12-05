const drink = {
  color: "brown",
  carbonated: true,
  sugar: 40,
};

//================= Type Inference Issue with Tuples===================================
const pepsi = ["brown", true, 40];
pepsi[0] = 40;
pepsi[2] = "black";

//===================Type annotation with Tuples=============================
const pepsi1: [string, boolean, number] = ["brown", true, 40];

//This will give an error: Type 'number' is not assignable to type 'string'.
//pepsi1[0] = 40;

// This will give an error: Type 'string' is not assignable to type 'number'. 
//pepsi1[2] = "black";

//=========================Type alias: Resuable Types====================
type Drink = [string, boolean, number];

const pepsi2: Drink = ['brown', true, 40]; 
const sprite:Drink = ["tranparent", true, 50];
const tea:Drink = ["black", false, 0];


//=========================== why tuples=============================
// There very little use case for this which we will explore later

const carSpecs = [400, 3345];

//Tuples: with not much meaningful values or props
const carSpecs1 : [number, number] = [400, 3345];

// More readable and meaningful props with objects
const carSpecObj = {
    horsePower: 400,
    weight: 3345,
}