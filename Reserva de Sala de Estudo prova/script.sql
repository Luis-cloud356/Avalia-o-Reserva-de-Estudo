DROP DATABASE IF EXISTS reserva_de_sala_de_estudo;
CREATE DATABASE reserva_de_sala_de_estudo;
USE reserva_de_sala_de_estudo;

CREATE TABLE aluno (
id_aluno INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(40) NOT NULL,
turma VARCHAR(10) NOT NULL
);

CREATE TABLE sala (
id_sala INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(40) NOT NULL,
capacidade INTEGER NOT NULL
);

CREATE TABLE reservas (
id INT AUTO_INCREMENT PRIMARY KEY,
data_reserva date NOT NULL,
horario VARCHAR(100) NOT NUll,
id_aluno INT,
id_sala INT,
FOREIGN KEY (id_aluno) REFERENCES aluno(id_aluno),
FOREIGN KEY (id_sala) REFERENCES sala(id_sala)
);

INSERT INTO aluno VALUES(DEFAULT, "Jose", "2°A");
INSERT INTO aluno VALUES(DEFAULT, "Fernando", "1°A");

INSERT INTO sala VALUES(DEFAULT, "Sala de Matematica", "10");
INSERT INTO sala VALUES(DEFAULT, "Sala de Portugues", "15");

INSERT INTO reservas VALUES(DEFAULT, "2025-09-25","12:00",1,2);
INSERT INTO reservas VALUES(DEFAULT, "2025-11-30", "13:30",2,1);


SELECT COUNT(reservas.id) AS Total_Reserva_Aluno FROM aluno INNER JOIN reservas ON aluno.id_aluno = reservas.id_aluno;

SELECT COUNT(reservas.id) AS Total_Reservas_Sala FROM sala INNER JOIN reservas ON sala.id_sala = reservas.id_sala;