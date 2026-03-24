document.getElementById('registroForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;

    try {
        const response = await fetch('http://localhost:3000/registro', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nombre })
        });

        const data = await response.json();

        if (response.ok) { // Status 200 - 299
            console.log("Éxito:", data);
        } else { // Errores 400 o 500
            console.error("Error del servidor:", data);
        }
    } catch (error) {
        console.error("Error de conexión: No se pudo conectar con el servidor. ¿Está el backend encendido?", error);
    }
});
