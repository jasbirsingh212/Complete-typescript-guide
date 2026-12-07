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
}

printVehicleUpdated(oldCivic);

