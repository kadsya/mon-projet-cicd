const request = require('supertest');
const app = require('../src/app');

describe('GET /', () => {
    it('doit retourner un statut 200 et le message de succès', async () => {
        const res = await request(app).get('/');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('status', 'success');
    });
});
