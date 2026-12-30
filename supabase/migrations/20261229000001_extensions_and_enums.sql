-- btree_gist lets a GiST exclusion constraint combine uuid equality with range overlap.
create extension if not exists btree_gist with schema extensions;

create type public.user_role as enum ('admin', 'staff', 'demo');

create type public.quote_status as enum ('novo', 'em_analise', 'enviado', 'aprovado', 'recusado');

create type public.appointment_status as enum ('agendado', 'concluido', 'cancelado');
