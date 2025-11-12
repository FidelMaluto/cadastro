import { db } from '../db.js';

// Listar os usuários
export const getUsers = async (req, res) =>{
    db.query('SELECT * FROM usuarios', (err, data) =>{
        if(err){
            console.log('Erro ao consultar o banco.!');
            return res.status(500).json({message: "Erro ao consultar o banco.!"});
        } else {
            return res.status(200).json(data);
        }
    })
}

// Listar apenas um usuário
export const getOneUser = async (req, res) =>{
    const { id } = req.params;

    db.query('SELECT * FROM usuarios WHERE id = ?', [ id ], (err, data) =>{
        if(err){
            console.log('Erro ao pegar usuário.', err);
            return res.status(500).json({message: "Erro no servidor"});
        } else {
            return res.status(200).json(data)
        }
    })
}

//Cadastrar novo usuário
export const postUser = async (req, res) =>{
    const { PrimeiroNome, UltimoNome, Email, Numero } = req.body;

    db.query('INSERT INTO usuarios( PrimeiroNome, UltimoNome, Email, Numero ) VALUES(?, ?, ?, ?)', [ PrimeiroNome, UltimoNome, Email, Numero ], 
        (err, data) =>{
            if(err){
                console.log('Erro ao Adicionar usuário.!', err);
                return res.status(500).json({message: "Erro ao Adicionar.!"});
            } else {
                return res.status(201).json({id: data.insertid,  PrimeiroNome, UltimoNome, Email, Numero })
            }
        }
    )
}

// Atualizar usuário
export const putUser = async (req, res) =>{
    const { id } = req.params; 
    const {  PrimeiroNome, UltimoNome, Email, Numero } = req.body;

    db.query('UPDATE usuarios SET  PrimeiroNome = ?, UltimoNome = ?, Email = ?, Numero = ? WHERE id = ?', [ PrimeiroNome, UltimoNome, Email, Numero, id],
        (err, data) =>{
            if(err){
                console.log('Erro ao atualizar os dados do usuário!', err);
                return;
            } else {
                return res.status(201).json({id: data.insertid,  PrimeiroNome, UltimoNome, Email, Numero});
            }
        }
    )
}

// Eliminar um usuário
export const deleteUser = async (req, res) =>{
    const { id } = req.params;

    db.query('DELETE FROM usuarios WHERE id = ?', [ id ], (err, data) =>{
        if(err) {
            console.log('Erro ao deletar usuário.!');
            return;
        } else {
            return res.status(200).json({message: "Eliminado com êxito."});
        }
    })
}

// Login do usúario
export const login = async (req, res) =>{
    const { Email, Numero } = req.body;

    db.query('SELECT * FROM usuarios WHERE Email = ? AND Numero = ?', [Email, Numero], (err, data) =>{
        if(err){
            console.log("Erro ao buscar usuário.!", err);
            return res.status(500).json({message: "Erro ao buscar usuário.! "});
        }
        
        if(data.length === 0){
            return res.status(401).json({message: "Dados incorretos"});
        } else {
            return res.status(200).json({message: "Logado com suces!", Usuario: data[0]});
        }
    });
}
