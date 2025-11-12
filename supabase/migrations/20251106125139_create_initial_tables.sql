/*
  # Создание основных таблиц для NeuralHub Sites

  1. Новые таблицы
    - `users`
      - `id` (uuid, primary key) - ID пользователя из auth.users
      - `email` (text) - Email пользователя
      - `name` (text) - Полное имя
      - `avatar_url` (text) - URL аватара
      - `plan` (text) - Тариф: starter, pro, business
      - `created_at` (timestamptz) - Дата создания
      - `updated_at` (timestamptz) - Дата обновления
    
    - `sites`
      - `id` (uuid, primary key) - ID сайта
      - `user_id` (uuid, foreign key) - ID владельца
      - `name` (text) - Название сайта
      - `url` (text, unique) - URL сайта
      - `template` (text) - Шаблон сайта
      - `content` (jsonb) - Контент сайта в JSON
      - `status` (text) - Статус: draft, published, archived
      - `created_at` (timestamptz) - Дата создания
      - `updated_at` (timestamptz) - Дата обновления
    
    - `analytics`
      - `id` (uuid, primary key) - ID записи
      - `site_id` (uuid, foreign key) - ID сайта
      - `views` (integer) - Количество просмотров
      - `unique_visitors` (integer) - Уникальные посетители
      - `bounce_rate` (numeric) - Показатель отказов
      - `conversions` (integer) - Конверсии
      - `date` (date) - Дата статистики
    
    - `payments`
      - `id` (uuid, primary key) - ID платежа
      - `user_id` (uuid, foreign key) - ID пользователя
      - `amount` (integer) - Сумма в копейках
      - `plan` (text) - Тариф
      - `status` (text) - Статус: pending, success, failed
      - `created_at` (timestamptz) - Дата создания

  2. Безопасность
    - Включена RLS для всех таблиц
    - Политики доступа для аутентифицированных пользователей
    - Пользователи могут работать только со своими данными
*/

-- Создание таблицы users
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  name text NOT NULL DEFAULT '',
  avatar_url text,
  plan text NOT NULL DEFAULT 'starter' CHECK (plan IN ('starter', 'pro', 'business')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Создание таблицы sites
CREATE TABLE IF NOT EXISTS sites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT 'Без названия',
  url text UNIQUE,
  template text DEFAULT 'default',
  content jsonb DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Создание таблицы analytics
CREATE TABLE IF NOT EXISTS analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
  views integer DEFAULT 0,
  unique_visitors integer DEFAULT 0,
  bounce_rate numeric(5,2) DEFAULT 0,
  conversions integer DEFAULT 0,
  date date NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE(site_id, date)
);

-- Создание таблицы payments
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount integer NOT NULL,
  plan text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'success', 'failed')),
  created_at timestamptz DEFAULT now()
);

-- Включение RLS для всех таблиц
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Политики для таблицы users
CREATE POLICY "Пользователи могут читать свои данные"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Пользователи могут обновлять свои данные"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Пользователи могут создавать свой профиль"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Политики для таблицы sites
CREATE POLICY "Пользователи могут читать свои сайты"
  ON sites FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Пользователи могут создавать сайты"
  ON sites FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Пользователи могут обновлять свои сайты"
  ON sites FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Пользователи могут удалять свои сайты"
  ON sites FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- Политики для таблицы analytics
CREATE POLICY "Пользователи могут читать аналитику своих сайтов"
  ON analytics FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM sites
      WHERE sites.id = analytics.site_id
      AND sites.user_id = auth.uid()
    )
  );

CREATE POLICY "Система может создавать записи аналитики"
  ON analytics FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM sites
      WHERE sites.id = analytics.site_id
      AND sites.user_id = auth.uid()
    )
  );

-- Политики для таблицы payments
CREATE POLICY "Пользователи могут читать свои платежи"
  ON payments FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Система может создавать платежи"
  ON payments FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Создание индексов для оптимизации
CREATE INDEX IF NOT EXISTS idx_sites_user_id ON sites(user_id);
CREATE INDEX IF NOT EXISTS idx_sites_status ON sites(status);
CREATE INDEX IF NOT EXISTS idx_analytics_site_id ON analytics(site_id);
CREATE INDEX IF NOT EXISTS idx_analytics_date ON analytics(date);
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON payments(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);