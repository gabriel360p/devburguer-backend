//precisamos importar nossos controllers
import UserController from './app/controllers/UserController.js';
import SessionController from './app/controllers/SessionController.js';
import ProductController from './app/controllers/ProductController.js';
import { Router } from 'express';
import multeConfig from './config/multer.cjs';
import multer from 'multer';
import { authMiddleware } from './app/middlewares/auth.js';
import { isAdmin } from './app/middlewares/admin.js';
import CategorieController from './app/controllers/CategorieController.js';
import OrderController from './app/controllers/OrderController.js';
import CreatePaymentIntentController from './app/controllers/stripe/CreatePaymentIntentController.js';

const routes = new Router();

//nós vamos fazer o upload antes de chegar no controller, pois la no controller a gente só faz salvar o caminho até o arquivo
const upload = multer(multeConfig);
//Por isso o multer é um middleware, ele intercepta a request antes de chegar ao controller

//Criando sessão/realizando login
routes.post('/session', SessionController.store);




// USERS
routes.post('/users', UserController.store);
routes.get('/users', isAdmin, UserController.index);
routes.put('/users/:id', authMiddleware, UserController.update);
routes.delete('/users/:id', authMiddleware, UserController.delete);


//ou eu posso criar um "grupo"
routes.use(authMiddleware); //Todas as rotas abaixo estaram sendo validadas pelo middleware



// PRODUCTS
routes.get('/products', ProductController.index);
routes.post('/products', upload.single('file'), ProductController.store);
routes.put(
  '/products/:id',
  upload.single('file'),
  ProductController.update,
);
routes.delete('/products/:id', isAdmin, ProductController.delete);



// ORDERS
routes.get('/orders', OrderController.index);
routes.post('/orders', OrderController.store);
//passando middleware de isAdmin de forma individual
routes.put('/orders/:id', isAdmin, OrderController.update);
routes.delete('/oders/:id', isAdmin, OrderController.delete);




// CATEGORIES
routes.get('/categories', CategorieController.index);
routes.post(
  '/categories',
  upload.single('file'),
  CategorieController.store,
);
routes.put(
  '/update/categorie/:id',
  upload.single('file'),
  CategorieController.update,
);
routes.delete('/categories/:id', CategorieController.delete);

routes.post('/create-payment-intent', CreatePaymentIntentController.store);



export default routes;
