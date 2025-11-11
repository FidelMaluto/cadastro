import mysql from 'mysql';

export const db = mysql.createConnection(
    {
        host: 'localhost',
        user: 'root',
        password: 'Angola@123',
        database: 'crud'
    }
)

db.connect((err) => {
    if (err) {
        console.log('Erro na conexão!', err);
        return;
    } else {
        console.log('Conectado com sucesso!')
    }
})