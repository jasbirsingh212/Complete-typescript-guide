const oldCivic = {
  name: "civic",
  year: 2000,
  broken: true,
};

// function with long type annotations for arguments
const printVehicle = (vehicle: {
  name: string;
  year: number;
  broken: boolean;
}): void => {
  console.log(`Name: ${vehicle.name}`);
  console.log(`Year: ${vehicle.year}`);
  console.log(`Broken? ${vehicle.broken}`);
};

printVehicle(oldCivic);

// fixing the function to use an interface instead of long type annotations
interface Vehicle {
  name: string;
  year: number;
  broken: boolean;
}

const printVehicleUpdated = (vehicle: Vehicle): void => {
  console.log(`Name: ${vehicle.name}`);
  console.log(`Year: ${vehicle.year}`);
  console.log(`Broken? ${vehicle.broken}`);
};

printVehicleUpdated(oldCivic);

// interface with complex types and functions as properties
interface ComplexVehicle {
  name: string;
  year: number;
  broken: boolean;
  summary(): string;
}

const oldCivicComplex: ComplexVehicle = {
  name: "civic",
  year: 2000,
  broken: true,
  summary(): string {
    return `Name: ${this.name}, Year: ${this.year}, Broken? ${this.broken}`;
  },
};

const printComplexVehicle = (vehicle: ComplexVehicle): void => {
  console.log(vehicle.summary());
};

printComplexVehicle(oldCivicComplex);
