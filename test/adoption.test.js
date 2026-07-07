const request = require('supertest');
const { expect } = require('chai');
const app = require('../src/app'); // Importamos nuestra app sin prender el servidor

describe('Testing del Router de Adopciones (adoption.router.js)', () => {
    
    // =========================================================
    // GRUPO 1: Tests para GET /api/adoptions
    // =========================================================
    describe('GET /api/adoptions', () => {
        it('Debería obtener un arreglo con todas las adopciones (Caso Éxito)', async () => {
            const response = await request(app).get('/api/adoptions');
            
            // Verificamos el código de estado HTTP
            expect(response.status).to.equal(200);
            // Verificamos que el formato de respuesta sea el correcto
            expect(response.body.status).to.equal('success');
            // Verificamos que el payload sea un arreglo
            expect(Array.isArray(response.body.payload)).to.be.true;
        });
    });

    // =========================================================
    // GRUPO 2: Tests para GET /api/adoptions/:id
    // =========================================================
    describe('GET /api/adoptions/:id', () => {
        it('Debería obtener una adopción específica por su ID (Caso Éxito)', async () => {
            // Buscamos el ID "1" que sabemos que existe en nuestro mock de data.js
            const response = await request(app).get('/api/adoptions/1');
            
            expect(response.status).to.equal(200);
            expect(response.body.payload).to.have.property('petName', 'Firulais');
        });

        it('Debería devolver error 404 si la adopción no existe (Caso Error)', async () => {
            // Buscamos un ID que no existe
            const response = await request(app).get('/api/adoptions/999');
            
            expect(response.status).to.equal(404);
            expect(response.body.error).to.equal('Adopción no encontrada');
        });
    });

    // =========================================================
    // GRUPO 3: Tests para POST /api/adoptions
    // =========================================================
    describe('POST /api/adoptions', () => {
        it('Debería crear una nueva adopción correctamente (Caso Éxito)', async () => {
            const mockAdoption = {
                petName: "Rex",
                ownerName: "Franco"
            };

            const response = await request(app).post('/api/adoptions').send(mockAdoption);
            
            expect(response.status).to.equal(201); // 201 Created
            expect(response.body.payload).to.have.property('petName', 'Rex');
            // Verificamos que se haya asignado un status "pending" por defecto
            expect(response.body.payload).to.have.property('status', 'pending');
        });

        it('Debería devolver error 400 si faltan campos obligatorios (Caso Validación)', async () => {
            // Enviamos un objeto incompleto (falta ownerName)
            const incompleteAdoption = {
                petName: "Michi"
            };

            const response = await request(app).post('/api/adoptions').send(incompleteAdoption);
            
            expect(response.status).to.equal(400); // 400 Bad Request
            expect(response.body.error).to.equal('Faltan campos obligatorios');
        });
    });
});