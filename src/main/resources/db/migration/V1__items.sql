CREATE TABLE items (id integer PRIMARY KEY, name text NOT NULL);
ALTER TABLE items ADD COLUMN display_name text GENERATED ALWAYS AS (name) STORED;
INSERT INTO items (id, name) VALUES (42, 'after');
