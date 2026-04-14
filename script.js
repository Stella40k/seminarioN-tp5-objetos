async function operarEnServidor(operacion, lenguaje) {
  const matrizA = obtenerMatriz("A");
  const matrizB = obtenerMatriz("B");
  if (!matrizA || !matrizB) return;

  // Si es Node, va al puerto 3000. Si es Python, al 5000.
  let url =
    lenguaje === "node"
      ? `http://localhost:3000/${operacion}`
      : `http://localhost:5000/${operacion}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ matrizA, matrizB }),
    });

    const data = await response.json();
    if (data.resultado) {
      mostrarResultado(data.resultado);
    } else {
      alert("Error: " + data.error);
    }
  } catch (error) {
    alert(
      "Error de conexión. ¿Está el servidor de " + lenguaje + " encendido?",
    );
  }
}
