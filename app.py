from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app) # Esto permite que tu frontend se comunique con Python

@app.route('/multiplicar', methods=['POST'])
def multiplicar():
    data = request.get_json()
    A = data.get('matrizA')
    B = data.get('matrizB')

    # Validación de dimensiones para multiplicación:
    # Columnas de A deben ser iguales a Filas de B
    filas_A = len(A)
    cols_A = len(A[0])
    filas_B = len(B)
    cols_B = len(B[0])

    if cols_A != filas_B:
        return jsonify({"error": "Las columnas de A deben coincidir con las filas de B"}), 400

    # Crear matriz de resultado llena de ceros
    resultado = [[0 for _ in range(cols_B)] for _ in range(filas_A)]

    # Algoritmo de multiplicación
    for i in range(filas_A):
        for j in range(cols_B):
            for k in range(cols_A):
                resultado[i][j] += A[i][k] * B[k][j]

    return jsonify({"resultado": resultado})

if __name__ == '__main__':
    app.run(port=5000, debug=True)