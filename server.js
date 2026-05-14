const express = require('express');
const {Pool} = require('pg');
const cors = require('cors');
require('dotenv').config();//Cargar la libreria dotenv -> crear archivos .env
const bcrypt = require('bcrypt');//Cargar la libreria bcrypt -> Crear hashes de las passwords
const jwt = require('jsonwebtoken');//Cargar la libreria JWT -> Firmar los Tokens de auth


const app=express();

app.use(express.json());

app.use(cors());

const pool= new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

//--- RUTAS DE AUTENTICACIÓN ---
//REGISTRO
app.post('/auth/registro', async (req,res)=>{
    try {
        const {email,password}=req.body;
        //Generar Hash de contraseña
        const saltRounds = 10;//Decirle a bcrypt que ejecute 2^10 veces el algoritmo no paralelizable
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        //Guardar nuevo usuario en la BD
        const result = await pool.query('INSERT INTO api_users (email,password) VALUES ($1, $2) RETURNING id, email, creation_date',
            [email, hashedPassword]
        );
        res.status(201).json({
            mensaje: 'Usuario creado exitosamente',
            usuario: result.rows[0]
        });
    } catch (error) {
        if(error.code === '23505'){
            return res.status(400).json({error: "El email ya está en uso por otro usuario"+error.message});
        }
        res.status(500).json({error:"No se ha podido registrar en usuario: "+error.message})
    }
});

//LOGIN
app.post('/auth/login', async (req, res)=>{
    try {
        const {email, password} = req.body;
        const result = await pool.query('SELECT * FROM api_users WHERE email =$1', [email]);

        if(result.rows.length === 0){
            return res.status(401).json({error: "Credeniales Incorrectas"})
        }
        const usuario = result.rows[0];    
        const esValida = await bcrypt.compare(password, usuario.password);

        if (!esValida){
            return res.status(401).json({error: "Credenciales Incorrectas"});
        }

        const token = jwt.sign({id: usuario.id}, process.env.JWT_SECRET,{expiresIn: '2h'});
        res.json({token});
    } catch (error) {
        res.status(500).json({error: "No se pudo iniciar sesion: "+error.message});
    }
});

//--- MIDDLEWARE DE AUTENTICACIÓN ---

const verificarToken = (req, res, next) => {
    // Extracción del token del encabezado Authorization
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ error: "Acceso denegado. Se requiere token de seguridad." });
    };
    
    try {
        // Validación del token con la firma secreta
        const verificado = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verificado;
        next(); // Autoriza el paso al siguiente controlador
    } catch (error) {
        res.status(401).json({ error: "Token inválido o expirado." });
 }
};

app.get('/', async(req,res) => {
    try {
        res.json({mensaje: 'Api funcionando correctamente!'});
    } catch (error) {
        
    }
});


app.get('/clientes', async(req,res) => {
    try{
        const result= await pool.query('select * from clientes');
        res.json(result.rows);
    }catch(error){
        res.status(500).json({ error: error.message});
    }
});

app.get('/productos',  async(req,res) => {
    try{
        const result= await pool.query('select * from productos');
        res.json(result.rows);
    }catch(error){
        res.status(500).json({ error: error.message});
    }
});

app.get('/categorias',  async(req,res) => {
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

app.get('/clientes/:id',  async (req, res) => {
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

app.get('/productos/:id',  async (req, res) => {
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

app.post('/clientes', verificarToken,  async (req,res) => {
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

app.post('/productos', verificarToken, async (req,res) => {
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

app.delete('/clientes/:id', verificarToken,  async (req, res) => {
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

app.delete('/productos/:id', verificarToken,  async (req, res) => {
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
