/*
  Esse é o coração do projeto, ele liga o servidor e inicia os serviços. Quando esse arquivo é carregado, ele carrega
  todos os outros arquivos que estão importados
*/

import app from './app.js'; //importando os poderes do express
import './database/index.js'; //Importando o arquivo de conexão do banco de dados, assim sempre o arquivo server for
//iniciado, ele automaticamente puxar a conexão do banco

//definindo a porta que o servidor pode usar
const door = 3001;
app.listen(door, () =>
  console.log(`Aplicação esta rodando na porta: ${door}!`),
);
