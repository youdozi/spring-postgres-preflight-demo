ALTER TABLE items ADD CONSTRAINT items_name_nonempty CHECK (length(name) > 0);
