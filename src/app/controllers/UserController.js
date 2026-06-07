import { v4 } from 'uuid';
import User from '../models/User.js';
import * as Yup from 'yup';
import bcrypty from 'bcrypt';

class UserController {
  //CRUD

  async store(req, res) {
    //fazendo uma validação improvisada
    try {
      //regras de validação
      const schema = Yup.object({
        name: Yup.string().required(),
        email: Yup.string().required().email(),
        password_hash: Yup.string().required().min(8),
        admin: Yup.boolean(),
      });

      //pegando meus dados do body e validando
      schema.validateSync(req.body, { abortEarly: false, strict: true });

      const finded = await User.findOne({
        where: {
          email: req.body.email,
        },
      });

      if (finded) {
        return res.status(409).json({ error: 'Email já existente no banco de dados' });
      }

      const password_security = await bcrypty.hash(req.body.password_hash, 10);

      const user = await User.create({
        id: v4(), //pnpm add uuid -> precisamos adicionar
        name: req.body.name,
        email: req.body.email,
        password_hash: password_security,
        admin: req.body.admin,
      });
      return res.status(201).json({
        message: `Usuário ${user.name} criado com sucesso!`,
      });
    } catch (error) {
      res.status(400).json({ error: error.errors });
      console.log(error.errors);
      console.log(error);
    }
  }

  index(req, res) { }
  delete(req, res) { }
  update(req, res) { }
}

export default new UserController();
