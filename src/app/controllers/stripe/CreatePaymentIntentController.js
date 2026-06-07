import Stripe from "stripe";
import Yup from "yup";



const stripe = new Stripe('');



class CreatePaymentIntentController {
    async store(request, response) {

        const { products } = request.body;

        const schema = Yup.object({
            products: Yup.array()
                .required()
                .of(
                    Yup.object({
                        id: Yup.number().required(),
                        quantity: Yup.number().required(),
                        price: Yup.number().required(),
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

        const calculateOrderAmount = (items) => {
            return products.reduce((acc, current) => {
                return current.price * current.quantity + acc;
            }, 0);
            return total;
        }


        const amount = calculateOrderAmount(products);

        const paymentIntent = await stripe.paymentIntents.create({
            amount,
            currency: 'brl',
            automatic_payment_methods: {
                enabled: true,
            },
        });

        response.json({
            clientSecret: paymentIntent.client_secret,
            dpmCheckerLink: `https://dashboard.stripe.com/settings/payment_methods/review?transaction_id=${paymentIntent.id}`,
        });

    };

}
export default new CreatePaymentIntentController();