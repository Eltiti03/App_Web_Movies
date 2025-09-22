import { randomUUID } from 'crypto';
import mariadb from "mariadb";
const pool = mariadb.createPool({
    host: '127.0.0.1',
    user: 'root',
    port: 3306,
    password: '1234567890',
    database: 'SPIDERMAN_DB',
    connectionLimit: 10,
    bigIntAsNumber: true
});
export class consultApi {
    static async getApi() {
        const movie = await fetch(`https://imdb.iamidiotareyoutoo.com/search?q=Spiderman`);
        const data = await movie.json();
        return data;
    }
    static async createApi(input) {
        let conn;
        try {
            conn = await pool.getConnection();
            const newMovie = {
                IMDB_ID: randomUUID(),
                TITLE: input.TITLE,
                YEARS: input.YEARS,
                RANKING: input.RANKING,
                ACTORS: input.ACTORS
            };
            const result = await conn.query("INSERT INTO MOVIE (IMDB_ID, TITLE, YEARS, RANKING, ACTORS) VALUES (?, ?, ?, ?, ?)", [newMovie.IMDB_ID, newMovie.TITLE, newMovie.YEARS, newMovie.RANKING, newMovie.ACTORS]);
            const mensaje = { info: result };
            console.log(mensaje);
            return newMovie;
        }
        catch (err) {
            throw err;
        }
        finally {
            if (conn)
                conn.release();
        }
    }
    static async consultList() {
        let conn;
        try {
            conn = await pool.getConnection();
            const result = await conn.query("SELECT * FROM MOVIE;");
            return result;
        }
        catch (err) {
            throw err;
        }
    }
    static async updateRegister(id, input) {
        let conn;
        try {
            conn = await pool.getConnection();
            let result = await conn.query(`SELECT * FROM MOVIE WHERE IMDB_ID = ?`, [id]);
            if (result.length === 0) {
                return null;
            }
            const row = result[0];
            const registroUpdate = {
                TITLE: input.TITLE ?? row.TITLE,
                YEARS: input.YEARS ?? row.YEARS,
                RANKING: input.RANKING ?? row.RANKING,
                ACTORS: input.ACTORS ?? row.ACTORS
            };
            await conn.query("UPDATE MOVIE SET TITLE = ?, YEARS = ?, RANKING = ?, ACTORS = ? WHERE IMDB_ID = ?", [registroUpdate.TITLE, registroUpdate.YEARS, registroUpdate.RANKING, registroUpdate.ACTORS, id]);
            const updated = await conn.query("SELECT * FROM MOVIE WHERE IMDB_ID = ?", [id]);
            return updated[0];
        }
        catch (err) {
            throw err;
        }
        finally {
            if (conn)
                conn.release();
        }
    }
    static async deleteList(id) {
        let conn;
        try {
            conn = await pool.getConnection();
            let result = await conn.query(`SELECT IMDB_ID FROM MOVIE  WHERE IMDB_ID = ?`, [id]);
            if (result.length === 0) {
                return null;
            }
            result = await conn.query(`DELETE FROM MOVIE  WHERE IMDB_ID = ?`, [id]);
        }
        catch (err) {
            throw err;
        }
        finally {
            if (conn) {
                conn.release();
            }
        }
    }
}
