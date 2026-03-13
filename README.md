# Critical Dice API Tester

Este es un frontend simple para probar la API de Critical Dice v1.0 basada en la colección de Postman proporcionada.

## Cómo usar

1. Asegúrate de que el backend de la API esté corriendo en `http://localhost:8000/api/v1`.

2. Abre `index.html` en un navegador web (puedes usar un servidor local como Live Server en VS Code para evitar problemas de CORS).

3. Primero, realiza el login en la sección "Autenticación" para obtener un token de API.

4. Una vez logueado, puedes probar todos los endpoints de Characters, Users y los casos de error.

## Funcionalidades

- **Autenticación**: Login para obtener token, Logout para revocarlo.
- **Characters CRUD**: Crear, listar, obtener, actualizar y eliminar personajes.
- **Users CRUD**: Similar para usuarios.
- **Casos de Error**: Pruebas de errores comunes como campos faltantes, rangos inválidos, etc.

## Notas

- El token se guarda en localStorage para persistir entre recargas.
- Las respuestas se muestran en formato JSON en las áreas de respuesta.
- Asegúrate de que el backend permita CORS si ejecutas desde un servidor diferente.

## Archivos

- `index.html`: Página principal con todos los formularios.
- `styles.css`: Estilos para la interfaz.
- `script.js`: Lógica JavaScript para enviar requests.
- `Critical_Dice_API.postman_collection.json`: Colección original de Postman.