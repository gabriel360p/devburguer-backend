import jwt from 'jsonwebtoken';
import auth from '../../config/auth.js';

export const authMiddleware = (request, response, next) => {
  //acessando meu headers e pegando meu token de acesso individual de usuário
  if (!request.headers.authorization) {
    return response.status(401).json({ error: 'Token não informado' });
  }
  //pegando meu token caso ele exista
  const token = request.headers.authorization.split(' ')[1];

  try {
    jwt.verify(token, auth.secretKey, (error, decoded) => {
      if (error) {
        throw Error();
      } //caso algum erro acontecça (token invalido),ele lança manualmente um erro
      request.userId = decoded.id; //criando e mandando um campo dentro da minha request o valor do id do usuário
      request.userName = decoded.name; //criando e mandando um campo dentro da minha request com o nome do usuário
      request.userIsAdmin = decoded.admin; //criando e mandando um campo dentro da minha request com o nome do usuário
    });
  } catch (_er) {
    console.log('Ola');
    return response.status(401).json({ _er });
  }

  return next(); //segue reto caso não dê erros
};
