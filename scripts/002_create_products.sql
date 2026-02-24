-- Create products table
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(10,2) not null,
  category text not null check (category in ('Men', 'Women', 'Accessories')),
  image_url text,
  ar_enabled boolean default false,
  colors jsonb default '[]'::jsonb,
  color_codes jsonb default '[]'::jsonb,
  sizes jsonb default '[]'::jsonb,
  stock jsonb default '{}'::jsonb,
  created_by uuid references auth.users(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.products enable row level security;

-- Everyone can read products (including anonymous users)
create policy "products_select_all" on public.products
  for select using (true);

-- Only admins can insert products
create policy "products_insert_admin" on public.products
  for insert with check (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Only admins can update products
create policy "products_update_admin" on public.products
  for update using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Only admins can delete products
create policy "products_delete_admin" on public.products
  for delete using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );
