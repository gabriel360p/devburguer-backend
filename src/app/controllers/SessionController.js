import Yup from 'yup';
import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import authConfig from '../../config/auth.js';

class SessionController {
  async store(req, res) {
    //precisa ser passado nessa ordem, req,res

    console.log(req.body)

    try {
      //O Yup é feito só para fazer validações, então aqui estamos criando um objeto de validação do Yup:
      const schemaLoginUser = Yup.object({
        email: Yup.string().required().email(),
        password_hash: Yup.string().required().min(8),
      });

      //validando diretamente os dados do recebidos via login
      if (await schemaLoginUser.isValid(req.body, { strict: true })) {
        //o strict auto converte dados se estiverem em tipos de dados diferentes dos quais pedimos

        //Se os dados passarem na validação, nós vamos buscar o usuário
        const userLoginNow = await User.findOne({
          where: {
            email: req.body.email,
          },
        });
        if (!userLoginNow) {
          //early return
          return res.status(404).json({ error: 'Usuário não encontrado' });
        }
        if (
          !await bcrypt.compare(
            req.body.password_hash,
            userLoginNow.password_hash,
          ) //earyl return
        ) {
          return res.status(400).json({ error: 'Email ou senha errados' });
        }

        //Gerando TOKEN JWT
        //informaçãos do usuário
        const token = jwt.sign(
          { id: userLoginNow.dataValues.id },
          authConfig.secretKey, //nossa chave unica
          {
            expiresIn: authConfig.expiresIn, //tempo que o token vai durar, nesse caso 7 dias;
          },
        );

        //So vái chegar até aqui se não cair em nenhum return anterior
        res.json({
          name: userLoginNow.name,
          email: userLoginNow.email,
          id: userLoginNow.id,
          admin: userLoginNow.admin,
          token: token,
        });
      } else return res.send('Dados inválidos, revise');
    } catch (error) {
      res.json({ error: error.errors });
    }
  }
}

//fazemos assim com passando já a instância pq quando a gente chamar a sessioncontroller, é só chamar classe.function, não precisa instânciar objeto
export default new SessionController();
