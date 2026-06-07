import Yup from 'yup';
import Categorie from '../models/Categorie.js';

class CategorieController {
  //space

  async index(req, res) {
    try {
      const categories = await Categorie.findAll();
      return res.status(200).json({ categories });
    } catch (error) {
      return res.status(500).json({ error: 'Houve um erro' });
    }
  }

  async store(req, res) {
    //desestruturação dos dados do body
    const { name } = req.body;
    const path_img = req.file.filename;

    //os dados estão chegando corretamente
    // console.log(req.file.filename, path_img);

    //esquema de validação
    const schema = Yup.object({
      name: Yup.string().required(),
      path_img: Yup.string().required(),
    });

    //validação dos dados
    // exemplo de earyl return!
    try {
      // o yup validate retorna um error enquando o isValid apenas boolean
      await schema.validate({
        //o validate espera um objeto com os campos que ele deve validar
        name,
        path_img,
        strict: true,
      });
    } catch (er) {
      console.log(er);
      return res.json({ error: er.errors });
    }

    if ((await Categorie.findOne({ where: { name: name } })) != null) {
      return res.status(500).json({ error: `Categoria ${name} já cadastrada` });
    }

    try {
      await Categorie.create({
        name,
        path_img,
      });
      res.send(`${name} salvo!`).status(201);
    } catch (er) {
      return res.json({ error: er.errors[0].message });
    }
  }

  async update(req, res) {
    //desestruturação dos dados do body
    const { name } = req.body;
    let path_img;
    if (req.file) {
      path_img = req.file.filename;
    }
    const id = req.params.id;
    //os dados estão chegando corretamente
    // console.log(req.file.filename, path_img);

    //esquema de validação
    const schema = Yup.object({
      name: Yup.string(),
      path_img: Yup.string(),
    });

    //validação dos dados
    // exemplo de earyl return!
    try {
      // o yup validate retorna um error enquando o isValid apenas boolean
      await schema.validate({
        //o validate espera um objeto com os campos que ele deve validar
        name,
        path_img,
        strict: true,
      });
    } catch (er) {
      console.log(er);
      return res.json({ error: er.errors });
    }

    if ((await Categorie.findOne({ where: { name: name } })) != null) {
      return res.status(500).json({ error: `Categoria ${name} já cadastrada` });
    }

    try {
      await Categorie.update(
        {
          name,
          path_img,
        },
        {
          where: {
            id: id,
          },
        },
      );
      res.send(`${name} salvo!`).status(201);
    } catch (er) {
      return res.json({ error: er.errors[0].message });
    }
  }

  async delete(req, res) { }
}

export default new CategorieController();
