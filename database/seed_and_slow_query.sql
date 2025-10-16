
-- seed + slow query (igual ao anterior)
DROP TABLE IF EXISTS logacesso; DROP TABLE IF EXISTS cliente; DROP TABLE IF EXISTS pedido;
CREATE TABLE cliente (id SERIAL PRIMARY KEY,nome TEXT NOT NULL,email TEXT NOT NULL);
CREATE TABLE pedido (id SERIAL PRIMARY KEY,idcliente INT NOT NULL REFERENCES cliente(id),datacriacao TIMESTAMP NOT NULL DEFAULT now(),total NUMERIC(12,2) NOT NULL,status TEXT NOT NULL);
CREATE TABLE logacesso (id BIGSERIAL PRIMARY KEY,idcliente INT REFERENCES cliente(id),ip INET,useragent TEXT,datacriacao TIMESTAMP NOT NULL DEFAULT now(),sucesso BOOLEAN NOT NULL);
INSERT INTO cliente (nome,email) SELECT 'Cliente '||g,'c'||g||'@ex.com' FROM generate_series(1,2000) g;
INSERT INTO pedido (idcliente,datacriacao,total,status) SELECT (random()*1999)::int + 1, now() - (random()*120 || ' days')::interval, (random()*500)::numeric(12,2),(ARRAY['PAGO','PENDENTE','CANCELADO'])[1+floor(random()*3)] FROM generate_series(1,150000);
INSERT INTO logacesso (idcliente,ip,useragent,datacriacao,sucesso) SELECT (random()*1999)::int + 1, inet '192.168.0.0' + (random()*255)::int,(ARRAY['Chrome','Firefox','Edge','Safari'])[1+floor(random()*4)],now() - (random()*60 || ' days')::interval,random()>0.1 FROM generate_series(1,400000);
ANALYZE;
WITH acessos AS (SELECT c.id AS idcliente,c.nome,count(*) FILTER (WHERE sucesso=false) AS falhas FROM cliente c JOIN logacesso l ON c.id=l.idcliente WHERE date_trunc('day',l.datacriacao) >= (now()- interval '30 days') GROUP BY c.id,c.nome),
gastos AS (SELECT p.idcliente,sum(p.total) AS total_pago FROM pedido p WHERE (p.status='PAGO' OR upper(p.status)='pago') AND date_trunc('day',p.datacriacao) >= (now()- interval '30 days') GROUP BY p.idcliente)
SELECT a.idcliente,a.nome,a.falhas,coalesce(g.total_pago,0) AS total_pago_30d FROM acessos a LEFT JOIN gastos g ON a.idcliente=g.idcliente WHERE a.falhas>0 ORDER BY a.falhas DESC,total_pago_30d DESC;
