CREATE DATABASE supermercado;

use supermercado;

CREATE table productos
(
id int auto_increment primary key,
Cod_Producto int not null,
Nom_Prod varchar(100)not null,
Desc_Producto varchar(500),
Can_Producto int,
Pre_Producto decimal(20,3),
Est_Producto enum('Activo','Inactivo') default 'Activo'
);

 INSERT INTO productos (id,Cod_Producto, Nom_Prod, Desc_Producto, Can_Producto, Pre_Producto, Est_Producto) 
VALUES
(null,'93843','Leche','Leche de vaca exportada de nunca jamas','23', '150.56','Activo'),
(null, '83233','Pan','Pan Integral, con mas azucar que sal','43', '56.03','Activo'),
(null, '33928','galleta','Galletas de mantequilla, sin mantequilla', '87', '32.54','Activo'),
(null, '2846','huevo','Los huevos de la gallina amarilla','78', '18.29','Activo');

select * from productos;
