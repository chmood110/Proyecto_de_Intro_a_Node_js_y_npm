const planetas = require("./planetas");

const {
  mostrarPlanetas,
  contarPlanetas
} = require("./funciones");

console.log("Explorador Espacial Node.js");

mostrarPlanetas(planetas);

contarPlanetas(planetas);

console.log("\nFin del registro espacial.");
