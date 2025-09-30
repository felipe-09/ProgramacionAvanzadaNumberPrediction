# Number Prediction

Aplicación web construida con **Next.js** y **Node.js**, que permite **predecir un número escrito a mano en imágenes de 28x28 px**.  
La aplicación también guarda un historial de las imágenes procesadas y sus resultados de predicción.

---

## 🚀 Tecnologías usadas

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Node.js](https://nodejs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Docker](https://www.docker.com/)

---

## 📦 Requisitos previos

Antes de ejecutar el proyecto asegúrate de tener instalado:

- [Node.js >= 18](https://nodejs.org/en/download)
- [npm >= 9](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)
- [Docker](https://docs.docker.com/get-docker/)

---

## 🐳 Instalación y ejecución con Docker

1. Construye la imagen:

   ```bash
   docker build -t number-prediction .

   ```

2. Ejecuta el contenedor:
   ```bash
   docker run -p 3000:3000 number-prediction
   ```

---

## 🔧 Instalación en local (sin Docker)

1. Clona el repositorio:

   ```bash
   git clone <URL del proyecto>
   cd number-prediction

   ```

2. Instala dependencias y compila:

   ```bash
   npm install
   npm run build

   ```

3. Inicia la aplicacion:
   ```bash
   npm run start
   ```

---

## 📬 Uso con Postman

Puedes probar la API para enviar imágenes y obtener la predicción de número.

### Endpoint disponible

    •	POST http://localhost:3000/api/predict

### Request en Postman

1. Abre Postman y crea una nueva request.
2. Selecciona el método POST.
3. URL: http://localhost:3000/api/predict
4. En la pestaña Body, selecciona form-data.
5. Agrega el campo image:
   - Key: image
   - Type: File
   - Value: selecciona la imagen (de 28x28 px).
6. Agrega el campo invert:
   - Key: invert
   - type: Text
   - Value: "false" si el numero esta escrito en negro o "true" si el numero esta escrito en blanco.
7. Envía la request.

### Respuesta esperada

<pre lang="markdown">
```json
{
  "success": true,
  "process_time": "379.104µs",
  "operation": "predict",
  "results": {
    "0": 0,
    "1": 3.76,
    "2": 0.88,
    "3": 0.03,
    "4": 0.01,
    "5": 82.9,
    "6": 0,
    "7": 0.6,
    "8": 0,
    "9": 0.9
  },
  "prediction": 5,
  "accuracy": 82.9
}
```
</pre>
"# ProgramacionAvanzadaNumberPrediction" 
