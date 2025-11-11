import express from 'express';
import cors from 'cors';
import useRoute from './routes/users.js';

const app = express();

app.use(express.json());
app.use(cors());
app.use('/', useRoute);

app.listen(3388, ()=>{
    console.log(`App rodando na porta: http://localhost:3388`);
})
