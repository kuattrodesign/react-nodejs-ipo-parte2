CREATE TABLE clientes (
    codcli INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    morada VARCHAR(255),
    nif VARCHAR(20)
);

CREATE TABLE marcas (
    codmarca INT AUTO_INCREMENT PRIMARY KEY,
    marca VARCHAR(100) NOT NULL
);

CREATE TABLE veiculos (
    codveiculo INT AUTO_INCREMENT PRIMARY KEY,
    codmatricula VARCHAR(20) UNIQUE,
    datalivrete DATE,
    anofabrico INT,

    codcli INT,
    codmarca INT,

    FOREIGN KEY (codcli)
        REFERENCES clientes(codcli),

    FOREIGN KEY (codmarca)
        REFERENCES marcas(codmarca)
);

CREATE TABLE inspetores (
    codinspetor INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    email VARCHAR(100)
);

CREATE TABLE inspecoes (
    codinspecao INT AUTO_INCREMENT PRIMARY KEY,

    codcli INT,
    codmatricula VARCHAR(20),
    codinspetor INT,

    datainspecao DATE,

    numerofaltas INT,
    descricaofaltas TEXT,

    aprovado BOOLEAN,

    FOREIGN KEY (codcli)
        REFERENCES clientes(codcli),

    FOREIGN KEY (codinspetor)
        REFERENCES inspetores(codinspetor)
);



SET FOREIGN_KEY_CHECKS = 0;


/** inserir dados em clientes **/
INSERT INTO clientes
(nome, morada, nif)
VALUES

('João Silva',
 'Rua das Flores, Lisboa',
 '123456789'),

('Maria Santos',
 'Av. da República, Porto',
 '234567891'),

('Carlos Pereira',
 'Rua Central, Braga',
 '345678912'),

('Ana Costa',
 'Rua do Sol, Coimbra',
 '456789123'),

('Pedro Ferreira',
 'Av. da Liberdade, Lisboa',
 '567891234');


/** inserir dados em marcas **/
 INSERT INTO marcas
(marca)
VALUES

('Toyota'),
('Volkswagen'),
('BMW'),
('Mercedes'),
('Renault');


/** inserir dados em inspetores **/
INSERT INTO inspetores
(nome, email)
VALUES

('Pedro Santos',
 'pedro.santos@insp.pt'),

('Luís Martins',
 'luis.martins@insp.pt'),

('Carla Rodrigues',
 'carla.rodrigues@insp.pt');


/** inserir dados em veiculos **/
 INSERT INTO veiculos
(
    codmatricula,
    datalivrete,
    anofabrico,
    codcli,
    codmarca
)
VALUES

(
    '11-AA-11',
    '2019-01-10',
    2019,
    1,
    1
),

(
    '22-BB-22',
    '2020-06-15',
    2020,
    2,
    2
),

(
    '33-CC-33',
    '2021-03-20',
    2021,
    3,
    3
),

(
    '44-DD-44',
    '2018-11-05',
    2018,
    4,
    4
),

(
    '55-EE-55',
    '2022-08-01',
    2022,
    5,
    5
);


/** inserir dados em inspecoes **/
INSERT INTO inspecoes
(
    codcli,
    codmatricula,
    codinspetor,
    datainspecao,
    numerofaltas,
    descricaofaltas,
    aprovado
)
VALUES

(
    1,
    '11-AA-11',
    1,
    '2026-01-10',
    0,
    '',
    TRUE
),

(
    2,
    '22-BB-22',
    2,
    '2026-02-15',
    2,
    'Farol esquerdo fundido; Travões traseiros gastos',
    FALSE
),

(
    3,
    '33-CC-33',
    1,
    '2026-03-05',
    1,
    'Pneu dianteiro desgastado',
    FALSE
),

(
    4,
    '44-DD-44',
    3,
    '2026-04-12',
    0,
    '',
    TRUE
),

(
    5,
    '55-EE-55',
    2,
    '2026-05-20',
    0,
    '',
    TRUE
);