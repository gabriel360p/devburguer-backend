//Conexão do sequelize com o banco de dados

//É com esse arquivo que o Sequelizer se conecta ao banco, e é aqui que passamos a conexão do banco para as nossas models

import { Sequelize } from 'sequelize';
import databaseConfig from '../config/database.cjs';
import User from '../app/models/User.js';
import Product from '../app/models/Product.js';
import Categorie from '../app/models/Categorie.js';

//importando o mongoose, o ORM do mongoDB
import mongoose, { mongo } from 'mongoose';

//TODAS as models precisam está aqui dentro, pois assim estamos mostrando ao sequelizer as nossas models
const models = [User, Product, Categorie];

class Database {
  constructor() {
    this.init();
    this.mongo();
  }

  init() {
    //puxando as informaçãos do banco e inciando a conexão Sequelizer -> Banco de dados
    this.connection = new Sequelize(databaseConfig); // ESTABELECENDO COMUNICAÇÃO COM O BANCO DE DADOS!!!!!!!!!!!!1

    //MAP - Ele percorre toda a Array, e fazendo isso, ele entrega para as models a conexão do banco de dados
    models
      .map((model) => model.init(this.connection))
      .map(
        (model) => model.associate && model.associate(this.connection.models),
      );
    /*
      A Model ja espera receber essa conexão, portando dentro dela tem a function init que espera receber a conexão
    */
  }
  mongo() {
    //fazendo conexão com o banco mongo
    this.connection = mongoose.connect('mongodb://localhost:27018');
  }
}

export default new Database();
