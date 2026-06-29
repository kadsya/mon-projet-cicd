const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.status(200).json({ status: 'success', message: 'Pipeline Node.js CI/CD Opérationnel !' });
});

module.exports = app;

if (require.main === module) {
    app.listen(3000, () => console.log('Serveur démarré sur le port 3000'));
}
