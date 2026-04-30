/*
  # Create contact messages and portfolio tables

  1. New Tables
    - `contact_messages`
      - `id` (uuid, primary key)
      - `name` (text, sender name)
      - `email` (text, sender email)
      - `message` (text, message content)
      - `created_at` (timestamptz, when submitted)
    - `portfolio_projects`
      - `id` (uuid, primary key)
      - `title` (text, project title)
      - `description` (text, project description)
      - `image_url` (text, project image)
      - `link` (text, project link)
      - `created_at` (timestamptz)
  2. Security
    - Enable RLS on both tables
    - Allow anonymous inserts on contact_messages (public contact form)
    - Portfolio projects are read-only for public
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (
    name <> '' AND email <> '' AND message <> ''
  );

CREATE TABLE IF NOT EXISTS portfolio_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  link text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view portfolio projects"
  ON portfolio_projects
  FOR SELECT
  TO anon
  USING (title <> '');
