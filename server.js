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


app.listen(3000, () => {
    console.log("Servidor corriendo en la ruta http://localhost:3000");
});
