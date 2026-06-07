import Sequelize, { Model } from 'sequelize';

class Product extends Model {
  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,
        path_img: Sequelize.STRING,
        price: Sequelize.INTEGER,
        categorie_id: Sequelize.STRING,
        offer: Sequelize.STRING,
        url: {
          type: Sequelize.VIRTUAL,
          get() {
            //campo virtual, esse é um campo que não é salvo no banco de dados, ele é gerado na hora que o código roda e depois some
            //product-file é uma rota que a gente pode definir só para acessar os arquivos do projeto
            return `http://localhost:3001/products-file/${this.path_img}`;
          },
        },
      },
      {
        sequelize,
        tableName: 'products',
      },
    );
    return this;
  }

  //Informando a minha model que agora ela tem uma chave estrangeira, que agora ela não é mais independente.
  static associate(models) {
    this.belongsTo(models.Categorie, {
      foreignKey: 'categorie_id',
      as: 'categorie', //alias, na tabela de produto, veremos a coluna categoria como 'categorie'
    });
  }
}

export default Product;
