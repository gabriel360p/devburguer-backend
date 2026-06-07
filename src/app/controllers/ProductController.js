import Yup from 'yup';
import Product from '../models/Product.js';
import Categorie from '../models/Categorie.js';
import { where } from 'sequelize';

class ProductController {
  //space

  async index(req, res) {
    // Pegar todos os produtos do banco de dadosre
    const products = await Product.findAll({
      //puxandos os dados da minha tabela de categorias, pois produtos e categorias estão em um relacionamento
      include: {
        model: Categorie, //model
        as: 'categorie', //apelido
        attributes: ['id', 'name'], //os campos da minha tabela que eu quero que me traga, se eu não, ele tras tudo
      },
    });

    // console.log(req.userId);
    return res.status(201).json({ products });
  }

  async store(req, res) {
    //desestruturação dos dados do body
    const price = parseInt(req.body.price, 10);
    const { name, categorie_id, offer } = req.body;
    const { filename } = req.file;

    //os dados estão chegando corretamente
    console.log(name, categorie_id, filename, price);

    //esquema de validação
    const schema = Yup.object({
      name: Yup.string(),
      filename: Yup.string(),
      price: Yup.number(),
      categorie_id: Yup.number(),
      offer: Yup.boolean(),
    });

    //validação dos dados
    // exemplo de earyl return!
    try {
      // o yup validate retorna um error enquando o isValid apenas boolean
      await schema.validate({
        //o validate espera um objeto com os campos que ele deve validar
        name,
        categorie_id,
        price,
        filename,
        offer,
        abortEarly: false,
        strict: true,
      });
    } catch (er) {
      console.log(er);
      return res.json({ error: er.errors });
    }

    try {
      await Product.create({
        path_img: filename,
        name: name,
        price: price,
        offer: offer,
        categorie_id: categorie_id,
      });
      res.send(`${name} salvo!`).status(201);
    } catch (er) {
      return res.json({ error: er });
    }
  }

  async update(req, res) {
    const { body } = req;

    const price = parseInt(body.price);

    const categorie_id = parseInt(body.categorie_id);


    let offer = body.offer.toLowerCase().trim();
    if (offer === 'true') { offer = true } else if (offer === 'false') { offer = false }

    console.log(typeof offer)
    const name = body.name;

    let path_img;

    if (req.file) {
      path_img = req.file.filename;
    }

    const schema = Yup.object({
      name: Yup.string(),
      price: Yup.number(),
      categorie_id: Yup.number(),
      offer: Yup.boolean(),
    });

    try {
      await schema.validate(
        {
          name,
          categorie_id,
          price,
          offer,
        },
        {
          abortEarly: false,
          strict: true,
        },
      );
    } catch (er) {

      console.log(er.errors)

      return res.status(400).json({
        error: er.errors,
      });

    }

    const id = req.params.id;

    try {
      await Product.update(
        {
          path_img,
          name,
          price,
          offer,
          categorie_id,
        },
        {
          where: { id },
        },
      );

      return res.status(201).send(`${name} salvo!`);
    } catch (er) {
      return res.json({
        error: er,
      });
    }
  }
  async delete(req, res) {
  }
}

export default new ProductController();
