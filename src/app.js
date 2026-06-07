/*
    Aqui nesse arquivo estamos definindo as configurações base do nosso app/express
*/
//Importando o poder do express
import express from 'express';
import routes from './routes.js'; //importando o nosso arquivo de rotas
import cors from 'cors'
//passando o poder do express para uma variável "central" que vamos poder usar em todo projeto

import fileRouteConfig from './config/fileRoute.cjs';

const app = express();
app.use(express.json()); //informando ao express ele deve aceitar json nas requisições
app.use(express.urlencoded({ extended: true }));
app.use('/products-file', fileRouteConfig);
app.use('/categorie-file', fileRouteConfig);
app.use(cors())
app.use(routes); //informando ao express nossas rotas, todas as requests chegar ao meu servidor deve ser enviado ao
//arquivo de routes
export default app; //tornando a variável visível para todo o projeto
