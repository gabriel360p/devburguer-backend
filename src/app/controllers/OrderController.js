import Product from '../models/Product.js';
import User from '../models/User.js';
import Categorie from '../models/Categorie.js';
import Order from '../schemas/Order.js';
import Yup from 'Yup';

class OrderController {
  async index(request, response) {
    const orders = await Order.find({}).lean();
    return response.status(200).json(orders);
  }

  async store(request, response) {
    if (!request.body.orderData) return response.status(400).json({ error: 'Seu Carrinho está vazio!' });

    const { products } = request.body.orderData;

    const user = await User.findOne({
      where: {
        id: request.userId,
      },
    });

    const schema = Yup.object({
      products: Yup.array()
        .required()
        .of(
          Yup.object({
            id: Yup.number().required(),
            quantity: Yup.number().required(),
          }),

        ),
    });

    try {
      await schema.validate(
        {
          products,
        },
        {
          abortEarly: false,
          strict: true,
        },
      );
    } catch (er) {
      return response.json({
        error: er.errors
      });
    }

    //o map tem retorno automático por que dentro dele se usa array function sem {}, se tiver {}, precisa adicionar o return!
    const ids = products.map((product) => product.id);

    //buscando apenas os produtos pelo ID
    const productsList = await Product.findAll({
      //o sequelize aceita uma array de ids para buscar vários produtos sem precisar usar o for() para percorrer indice por indice, ele já faz sozinho
      where: { id: ids },
      include: {
        //adicionando a cada objeto produto a sua respectiva categoria
        model: Categorie, //model
        as: 'categorie', //apelido - alias
        attributes: ['name'], //atributo do objeto categoria que eu quero
      },
    });

    // console.log("Lista de produtos: =========="+productsList)

    //Foi bem interessante formar esse objeto, a gente formou esse objeto com vários retalhos, dados vindos de lugares diferentes
    //juntamos tudo e montamos a lista abaixo
    const findedProducts = productsList.map((product) => {
      //pegando a quantidade de cada produto que o cliente forneceu na ordem, para isso a gente pego o products (request.body)
      //e estamos comparando com a lista de produtos que a gente montou, lembra? que a gente montou uma lista só pra pegar os dados
      //que a gente quer. Prondo, usando o find() a gente associou o produto com a sua devida quantidade. Javascript parece uma grande gambiarra KKKKKk
      const quantityOneProduct = products.find((p) => p.id === product.id);
      // console.log("teste"+product.id,product.name,product.price)
      //esses dados abaixo vieram de vários lugares para que no fim, juntarmos tudo e formar um objeto em específico
      const saveProduct = {
        id: product.id,
        name: product.name,
        categorie: product.categorie.name,
        price: product.price,
        quantity: quantityOneProduct.quantity,
        url: product.url,
      };
      return saveProduct;
    });

    //Todo o código acima para que possamos formar a "order" do pedido do cliente, uma grande arquitetura para formar um objeto de "order", isso é deliciosamente complexo

    const order = {
      user: { id: user.id, name: user.name },
      products: findedProducts,
      status: 'Pedido Realizado',
    };

    console.log(order);

    try {
      //salvando no mongo DB
      const newOrder = await Order.create(order);
      return response.status(201).send(`Pedido Salvo`);
    } catch (er) {
      return response.status(500).json({ error: er });
    }
  }



  async update(request, response) {
    const { status } = request.body;
    const id = request.params.id;

    const schama = Yup.object({
      status: Yup.string().required(),
    });

    try {
      schama.validateSync(request.body, { abortEarly: true, strict: true });
    } catch (er) {
      return response.status(500).json({ error: er });
    }
    console.log(id);

    try {
      await Order.updateOne({ _id: id }, { status });
    } catch (er) {
      return response.status(500).json({ error: er });
    }

    return response.status(200).json({ message: 'Pedido Atualizado!' });
  }



  async delete(request, response) { }
}

//é uma classe, tem que instanciar para acessar os metodos
export default new OrderController();
