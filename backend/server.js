require('dotenv').config();

const express = require('express');
const cors = require('cors');

const sequelize = require('./config/database');

console.log('SERVER ARRANCOU EM', new Date());

require('./config/associations');

const clientes = require('./routes/clientes');
const marcas = require('./routes/marcas');
const veiculos = require('./routes/veiculos');
const inspetores = require('./routes/inspetores');
const inspecoes = require('./routes/inspecoes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensagem: 'API operacional, vamos começar a brincadeira',
        estado: 'OK',
        timestamp: new Date()
    });
});

// routes 
app.use('/clientes', clientes);
app.use('/marcas', marcas);
app.use('/veiculos', veiculos);
app.use('/inspetores', inspetores);
app.use('/inspecoes', inspecoes);

sequelize.authenticate()
.then(() => {
    console.log('MySQL ligado');
})
.catch(err => {
    console.log(err);
});

app.listen(3000, () => {
    console.log('API ativa na porta 3000');
});
