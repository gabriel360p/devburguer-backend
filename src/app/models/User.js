import Sequelize, { Model } from 'sequelize';

//Configurando nossa Model
class User extends Model {
  static init(sequelize) {
    //Informando quais campos da nossa tabela vamos usar
    super.init(
      //passando um objeto que contém os campos da tabela que vamos usar
      {
        name: Sequelize.STRING,
        email: Sequelize.STRING,
        password_hash: Sequelize.STRING,
        admin: Sequelize.BOOLEAN,
      },
      {
        //passando como segundo parâmetro o sequelizer do static init
        //É ele que vai receber a conexão com o banco de dados a partir das configurações definidas em database/index
        sequelize,
        tableName: 'users',
      },
    );
    return this;
  }
}

export default User; //tornando nossa model 'visivel'
