-- Supabase SQL for users and documents tables
CREATE TABLE users (
  id serial PRIMARY KEY,
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE documents (
  id serial PRIMARY KEY,
  user_id integer REFERENCES users(id),
  filename text NOT NULL,
  filepath text NOT NULL,
  mime text NOT NULL,
  size integer NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- Create storage bucket via Supabase dashboard: 'documents'
