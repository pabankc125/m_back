import express from 'express';
import mongoose from 'mongoose';
import userRoute from "./routers/userRoute.js";
import productRouter from "./routers/productRoute.js";
import fileUpload from 'express-fileupload';
import morgan from 'morgan';

const port = 5000;
const app = express();

app.use(express.json());

mongoose.connect('mongodb+srv://pabankc123:pabankc123@cluster0.ou3cnlz.mongodb.net/project')
.then((val) => {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });

    console.log("Database Connected");
})
.catch((err) => {
    console.log(err);
});

app.get('/', (req, res) => {
    res.send("API is Running");
});

app.use(fileUpload({
    limits: { fileSize: 5 * 1024 * 1024 },
}));

app.use(morgan('dev'));

app.use('/uploads', express.static('uploads'));

app.use('/api/users', userRoute);

app.use('/api/products', productRouter);