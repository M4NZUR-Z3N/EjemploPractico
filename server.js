const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    if (req.url === '/registro' && req.method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                const nombre = data.nombre ? data.nombre.trim() : "";

                // ========== CASO: ERROR DEL CLIENTE (400/422) ==========
                const regexLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

                if (!nombre || !regexLetras.test(nombre)) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({
                        error: "Formato inválido",
                        details: "El nombre solo debe contener letras"
                    }));
                    return;
                }

                // ========== CASO: ÉXITO (201 Created) ==========
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    status: "success",
                    message: "Usuario registrado correctamente"
                }));

            } catch (error) {
                // ========== CASO: ERROR INESPERADO (500) CATCH ==========
                console.error("Error en el servidor:", error.message);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    error: "Error interno",
                    message: "Lo sentimos, ocurrió un problema en nuestros servidores"
                }));
            }
        });
    } else {
        // Rutas no validas
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Ruta no encontrada');
    }
});

server.listen(PORT, () => {
    console.log(`Servidor backend Node.js corriendo en http://localhost:${PORT}`);
    console.log('Listo para recibir peticiones en http://localhost:3000/registro');
});


