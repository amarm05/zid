-- Run this only on a new, empty database.
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  avatar TEXT
);

CREATE TABLE spots (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  user_id INTEGER REFERENCES users(id)
);

CREATE TABLE events (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  city TEXT NOT NULL,
  event_date DATE NOT NULL
);

CREATE TABLE walls (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  contact TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  image_url TEXT,
  user_id INTEGER NOT NULL REFERENCES users(id)
);
