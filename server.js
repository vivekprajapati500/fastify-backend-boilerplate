import Fastify from 'fastify'
import fastifyMongo from '@fastify/mongodb';
import userRouter from './src/routes/user.js'

const fastify = Fastify({
    logger: true
})

fastify.register(fastifyMongo, {
    forceClose: true,
    url: process.env.DB_URL
})

fastify.register(userRouter);

fastify.get("/", async () => {
  return { message: "Fastify + Mongo Connected ✅" };
});


const start = async () => {
    const PORT = process.env.PORT || 4000;
    try {
        await fastify.listen({ port: PORT });
        console.log(`Server is running on port : ${PORT}`);

    } catch (e) {
        fastify.log.error(e);
         console.log(`Server has error : ${e}`);
        process.exit(1);
    }
};

start();
