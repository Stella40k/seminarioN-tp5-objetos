async function operarEnServidor(operacion) {
  const matrizA = obtenerMatriz("A");
  const matrizB = obtenerMatriz("B");

  if (!matrizA || !matrizB) return;

  try {
    // Hacemos la petición al servidor Node
    const response = await fetch(`/${operacion}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ matrizA, matrizB }),
    });

    const data = await response.json();

    if (data.resultado) {
      mostrarResultado(data.resultado);
    } else {
      alert("Error en el servidor: " + data.error);
    }
  } catch (error) {
    console.error("Error al conectar con el servidor:", error);
    alert("Asegúrate de que el servidor Node esté corriendo.");
  }
}
