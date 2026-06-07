//Aqui a gente esta passando as informações do nosso banco de dados para o sequelizer, saber como acessar

module.exports = {
  dialect: 'postgres', //informando qual banco vamos usar
  host: 'localhost', //host do banco
  port: 5433, //porta do banco
  username: 'admin', //usuario que pode acessar o banco de dados
  database: 'devburguer', //nome do banco de dados
  password: '123456', //senha de acesso ao banco de dados

  //Aqui estamos inserindo algumas informações extras
  define: {
    //quando está true, significa que quando um objeto do nosso banco for criado ou atualizado, a data e a hora serão salvos
    timestamps: true,
    underscored: true,
    underscoredAll: true,
  },
};
