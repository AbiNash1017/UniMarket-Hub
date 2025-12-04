import { configDotenv } from 'dotenv';
import express from 'express'
import { connectDB } from './config/db.js';
import productRoute from './routes/product.route.js';

configDotenv();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());//allows us to accept json data from the req.body

app.use('/api/products', productRoute);

app.listen(5000, () => {
    connectDB();
    console.log('Server started at http://localhost:'+PORT);
});