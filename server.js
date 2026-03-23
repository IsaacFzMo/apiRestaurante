const express = require('express');
const {Pool} = require('pg');
const cors = require('cors');


const app=express();

app.use(express.json());

app.use(cors());

const pool= new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'restaurante_bd',
    password: '12345678',
    port: 5432
});

app.get('/clientes', async(req,res) => {
    try{
        const result= await pool.query('select * from clientes');
        res.json(result.rows);
    }catch(error){
        res.status(500).json({ error: error.message});
    }
});

app.get('/productos', async(req,res) => {
    try{
        const result= await pool.query('select * from productos');
        res.json(result.rows);
    }catch(error){
        res.status(500).json({ error: error.message});
    }
});

app.get('/categorias', async(req,res) => {
    try{
        const result= await pool.query('select * from categorias');
        res.json(result.rows);
    }catch(error){
        res.status(500).json({ error: error.message});
    }
});

app.get('/pedidos', async(req,res) => {
    try{
        const result= await pool.query('select * from pedidos');
        res.json(result.rows);
    }catch(error){
        res.status(500).json({ error: error.message});
    }
});

app.get('/detalle_pedido', async(req,res) => {
    try{
        const result= await pool.query('select * from detalle_pedido');
        res.json(result.rows);
    }catch(error){
        res.status(500).json({ error: error.message});
    }
});

app.get('/clientes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'SELECT * FROM clientes WHERE id_clientes = $1',
            [id]
        );
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/productos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'SELECT * FROM productos WHERE id_productos = $1',
            [id]
        );
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/clientes', async (req,res) => {
    try{

        const {nombre, apellidos, direccion} = req.body;

        const result= await pool.query(
            'INSERT INTO clientes (nombre, apellidos, direccion) VALUES ($1,$2,$3) RETURNING *',
            [nombre, apellidos, direccion]
        );

        res.json({
            mensaje: "Cliente creado correctamente",
            cliente: result.rows[0]
        });

    }catch(error){
        res.status(500).json({ error: error.message });
    }
});

app.post('/productos', async (req,res) => {
    try{

        const {nombre, precio, cantidad, id_categorias} = req.body;

        const result= await pool.query(
            'INSERT INTO productos (nombre, precio, cantidad, id_categorias) VALUES ($1,$2,$3,$4) RETURNING *',
            [nombre, precio, cantidad, id_categorias]
        );

        res.json({
            mensaje: "Producto creado correctamente",
            producto: result.rows[0]
        });

    }catch(error){
        res.status(500).json({ error: error.message });
    }
});

app.delete('/clientes/:id', async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query(
            'DELETE FROM clientes WHERE id_clientes = $1',
            [id]
        );

        res.json({ mensaje: 'Cliente eliminado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/productos/:id', async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query(
            'DELETE FROM productos WHERE id_productos = $1',
            [id]
        );

        res.json({ mensaje: 'Producto eliminado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/', async(req,res) => {
    try{
        res.json({mensaje: 'Api funcionado correctamente'});
    }catch(error){
        res.status(500).json({ error: error.message});
    }
});

app.listen(3000, () => {
    console.log("Servidor corriendo en la ruta http://localhost:3000");
});
