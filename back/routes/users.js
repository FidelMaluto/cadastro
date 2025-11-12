import express from 'express';
import { getUsers, postUser, putUser, deleteUser, login, getOneUser } from "../controllers/user.js";

const Route = express.Router();

Route.get('/usuarios', getUsers);

Route.get('/usuario/:id', getOneUser)

Route.post('/usuario', postUser);

Route.post('/usuario/login', login);

Route.put('/usuario/:id', putUser);

Route.delete('/usuario/:id', deleteUser);

export default Route;
