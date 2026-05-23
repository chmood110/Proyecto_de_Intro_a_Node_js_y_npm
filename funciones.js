function mostrarPlanetas(listaPlanetas) {
  console.log("\nLista de Planetas Favoritos\n");

  listaPlanetas.forEach((planeta, index) => {
    console.log(`${index + 1}. ${planeta.nombre}`);
    console.log(`   Descripción: ${planeta.descripcion}\n`);
  });
}

function contarPlanetas(listaPlanetas) {
  console.log(`Total de planetas registrados: ${listaPlanetas.length}`);
}

module.exports = {
  mostrarPlanetas,
  contarPlanetas
};
