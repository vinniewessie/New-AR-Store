-- Create orders table
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  items jsonb not null default '[]'::jsonb,
  subtotal numeric(10,2) not null,
  tax numeric(10,2) not null,
  total numeric(10,2) not null,
  payment_method text not null check (payment_method in ('cash', 'credit_card', 'credit')),
  payment_provider text,
  status text not null default 'pending' check (status in ('pending', 'processing', 'completed', 'cancelled')),
  receipt_number text not null,
  created_at timestamptz default now()
);

alter table public.orders enable row level security;

-- Users can see their own orders
create policy "orders_select_own" on public.orders
  for select using (
    auth.uid() = user_id
    or exists (
      select 1 from public.profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Authenticated users can insert orders
create policy "orders_insert_auth" on public.orders
  for insert with check (auth.uid() = user_id);

-- Only admins can update orders
create policy "orders_update_admin" on public.orders
  for update using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );
