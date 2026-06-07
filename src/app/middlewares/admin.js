import User from '../models/User.js';

export const isAdmin = async (request, response, next) => {
  try {
    const user = await User.findOne({
      where: { id: request.userId },
    });
    console.log(user.admin);
    if (!user.admin)
      return response.json({ error: 'Usuário não autorizado' }).status(401);
    //   console.log(request.userId);
    return next();
  } catch (er) {
    return response.json({ error: er });
  }
};
