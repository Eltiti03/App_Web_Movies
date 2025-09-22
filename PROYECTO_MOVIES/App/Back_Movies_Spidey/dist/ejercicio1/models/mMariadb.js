import mariadb from "mariadb";
const pool = mariadb.createPool({
    host: '127.0.0.1',
    user: 'root',
    port: 3306,
    password: '1234567890',
    database: 'SPIDERMAN_DB',
    connectionLimit: 10
});
export class consultApi {
    static async createApi(input) {
        let conn;
        conn = await pool.getConnection();
        const { IMDB_ID, TITLE, YEAR, RANK, ACTORS } = input;
        const result = (await conn).query('INSERT INTO MOVIE (IMDB_ID, TITLE, RANK, ACTORS) VALUES (?,?,?,?,?)', [IMDB_ID, TITLE, YEAR, RANK, ACTORS]);
        console.log(result);
        return result;
    }
    static async consultList() {
        let conn;
        conn = await pool.getConnection();
        const resultados = await (await conn).query('SELECT * FROM MOVIE;');
        console.log(resultados);
        return resultados;
    }
    static async updateList(id, input) {
    }
    static async deleteList(id) {
    }
}
