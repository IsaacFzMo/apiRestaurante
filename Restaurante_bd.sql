CREATE TABLE api_users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(150) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

create table categorias (
	id_categorias serial primary key,
	nombre varchar(100) not null
);

create table clientes (
	id_clientes serial primary key,
	nombre varchar(100) not null,
	apellidos varchar(180) not null,
	direccion varchar(100) not null
);

create table productos (
	id_productos serial primary key,
	nombre varchar(100) not null,
	precio float,
	cantidad int,
	id_categorias int,
	constraint fk_categorias foreign key(id_categorias)
	references categorias (id_categorias) on delete set null
);

create table pedidos (
	id_pedidos serial primary key,
	fecha date,
	id_clientes int,
	constraint fk_clientes foreign key(id_clientes)
	references clientes (id_clientes) on delete set null
);

create table detalle_pedido (
	id_detallepedido serial primary key,
	id_pedidos int,
	id_productos int,
	constraint fk_pedidos foreign key(id_pedidos)
	references pedidos (id_pedidos) on delete set null,
	constraint fk_productos foreign key(id_productos)
	references productos (id_productos) on delete set null
);

-- CATEGORIAS
insert into categorias (nombre) values ('Electrónica');
insert into categorias (nombre) values ('Ropa');
insert into categorias (nombre) values ('Hogar');
insert into categorias (nombre) values ('Deportes');

-- CLIENTES
insert into clientes (nombre, apellidos, direccion) values ('Juan', 'Perez Lopez', 'San José');
insert into clientes (nombre, apellidos, direccion) values ('Maria', 'Gonzalez Rojas', 'Heredia');
insert into clientes (nombre, apellidos, direccion) values ('Carlos', 'Ramirez Soto', 'Alajuela');
insert into clientes (nombre, apellidos, direccion) values ('Ana', 'Fernandez Mora', 'Cartago');

-- PRODUCTOS
insert into productos (nombre, precio, cantidad, id_categorias) values ('Laptop', 750.50, 10, 1);
insert into productos (nombre, precio, cantidad, id_categorias) values ('Camiseta', 15.99, 50, 2);
insert into productos (nombre, precio, cantidad, id_categorias) values ('Silla', 45.00, 20, 3);
insert into productos (nombre, precio, cantidad, id_categorias) values ('Balón', 25.75, 30, 4);

-- PEDIDOS
insert into pedidos (fecha, id_clientes) values ('2026-03-01', 1);
insert into pedidos (fecha, id_clientes) values ('2026-03-02', 2);
insert into pedidos (fecha, id_clientes) values ('2026-03-03', 3);
insert into pedidos (fecha, id_clientes) values ('2026-03-04', 4);

-- DETALLE_PEDIDO
insert into detalle_pedido (id_pedidos, id_productos) values (1, 1);
insert into detalle_pedido (id_pedidos, id_productos) values (2, 2);
insert into detalle_pedido (id_pedidos, id_productos) values (3, 3);
insert into detalle_pedido (id_pedidos, id_productos) values (4, 4);

select * from clientes;
select * from productos;
select * from pedidos;
select * from detalle_pedido;
select * from categorias;
SELECT 
    dp.id_detallepedido,
    p.fecha,
    c.nombre AS nombre_cliente,
    c.apellidos,
    pr.nombre AS producto,
    pr.precio
FROM detalle_pedido dp
INNER JOIN pedidos p 
    ON dp.id_pedidos = p.id_pedidos
INNER JOIN clientes c 
    ON p.id_clientes = c.id_clientes
INNER JOIN productos pr 
    ON dp.id_productos = pr.id_productos;