import Sequelize, { Model } from 'sequelize';

class Categorie extends Model {
  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,
        path_img: Sequelize.STRING,
        url: {
          type: Sequelize.VIRTUAL,
          get() {
            return `http://localhost:3001/categorie-file/${this.path_img}`;
          },
        },
      },
      {
        sequelize,
        tableName: 'categories',
      },
    );
    return this;
  }
}

export default Categorie;
