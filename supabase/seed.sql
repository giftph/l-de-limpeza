-- Fictitious data for development and the portfolio demo ONLY.
-- Never run against the real company database. Never copy real customer data here.
-- Idempotent: fixed ids + "on conflict do nothing".

insert into public.services (id, name, description) values
  ('00000000-0000-4000-8000-000000000001', 'Limpeza pré e pós mudança', 'Limpeza do imóvel antes da entrada ou depois da saída.'),
  ('00000000-0000-4000-8000-000000000002', 'Limpeza pós obra', 'Remoção de poeira e resíduos depois de obra ou reforma.'),
  ('00000000-0000-4000-8000-000000000007', 'Limpeza industrial', 'Galpões, fábricas e áreas de produção.'),
  ('00000000-0000-4000-8000-000000000008', 'Limpeza de imóveis desocupados', 'Imóvel vazio limpo para vender ou alugar.'),
  ('00000000-0000-4000-8000-000000000009', 'Limpeza de galpões', 'Galpões, depósitos e centros de distribuição.')
on conflict (id) do nothing;

insert into public.teams (id, name) values
  ('00000000-0000-4000-8000-000000000101', 'Equipe Azul'),
  ('00000000-0000-4000-8000-000000000102', 'Equipe Verde')
on conflict (id) do nothing;

-- Phones 55629000000xx are clearly fake.
insert into public.customers (id, name, phone, neighborhood) values
  ('00000000-0000-4000-8000-000000000201', 'Cliente Exemplo Um', '5562900000001', 'Bairro Exemplo A'),
  ('00000000-0000-4000-8000-000000000202', 'Cliente Exemplo Dois', '5562900000002', 'Bairro Exemplo B'),
  ('00000000-0000-4000-8000-000000000203', 'Empresa Fictícia Ltda', '5562900000003', 'Bairro Exemplo C'),
  ('00000000-0000-4000-8000-000000000204', 'Cliente Exemplo Quatro', '5562900000004', 'Bairro Exemplo A'),
  ('00000000-0000-4000-8000-000000000205', 'Cliente Exemplo Cinco', '5562900000005', 'Bairro Exemplo D')
on conflict (id) do nothing;

insert into public.quote_requests
  (id, customer_id, service_id, property_type, area_m2, desired_date, notes, consent_at, status)
values
  ('00000000-0000-4000-8000-000000000301', '00000000-0000-4000-8000-000000000201', '00000000-0000-4000-8000-000000000002',
   'Casa', 120, current_date + 5, 'Obra terminou semana passada.', now() - interval '1 hour', 'novo'),
  ('00000000-0000-4000-8000-000000000302', '00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000001',
   'Apartamento', 65, current_date + 10, null, now() - interval '1 day', 'em_analise'),
  ('00000000-0000-4000-8000-000000000303', '00000000-0000-4000-8000-000000000203', '00000000-0000-4000-8000-000000000009',
   'Galpão/indústria', 800, current_date + 3, 'Galpão vazio, entrega para novo inquilino.', now() - interval '2 days', 'enviado'),
  ('00000000-0000-4000-8000-000000000304', '00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000008',
   'Casa', 90, current_date + 1, null, now() - interval '4 days', 'aprovado'),
  ('00000000-0000-4000-8000-000000000305', '00000000-0000-4000-8000-000000000205', '00000000-0000-4000-8000-000000000007',
   'Galpão/indústria', 300, current_date + 2, 'Galpão novo, limpeza antes de começar a operar.', now() - interval '5 days', 'aprovado'),
  ('00000000-0000-4000-8000-000000000306', '00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000002',
   'Escritório', 40, current_date - 3, null, now() - interval '10 days', 'recusado')
on conflict (id) do nothing;

insert into public.quote_items (id, request_id, description, quantity, unit_price_cents) values
  ('00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000000303', 'Limpeza completa do galpão', 1, 350000),
  ('00000000-0000-4000-8000-000000000402', '00000000-0000-4000-8000-000000000303', 'Material de limpeza', 1, 40000),
  ('00000000-0000-4000-8000-000000000403', '00000000-0000-4000-8000-000000000304', 'Limpeza do imóvel vazio por m²', 90, 450),
  ('00000000-0000-4000-8000-000000000404', '00000000-0000-4000-8000-000000000305', 'Limpeza completa do galpão', 1, 60000),
  ('00000000-0000-4000-8000-000000000405', '00000000-0000-4000-8000-000000000305', 'Limpeza de vidros e janelas', 1, 80000)
on conflict (id) do nothing;

-- Times in Brasília time (company opens at 07:00).
insert into public.appointments (id, request_id, team_id, starts_at, ends_at, status) values
  ('00000000-0000-4000-8000-000000000501', '00000000-0000-4000-8000-000000000304', '00000000-0000-4000-8000-000000000101',
   (current_date + 1 + time '08:00') at time zone 'America/Sao_Paulo',
   (current_date + 1 + time '12:00') at time zone 'America/Sao_Paulo', 'agendado'),
  ('00000000-0000-4000-8000-000000000502', '00000000-0000-4000-8000-000000000305', '00000000-0000-4000-8000-000000000102',
   (current_date + 2 + time '14:00') at time zone 'America/Sao_Paulo',
   (current_date + 2 + time '17:00') at time zone 'America/Sao_Paulo', 'agendado'),
  ('00000000-0000-4000-8000-000000000503', '00000000-0000-4000-8000-000000000305', '00000000-0000-4000-8000-000000000102',
   (current_date + 3 + time '07:30') at time zone 'America/Sao_Paulo',
   (current_date + 3 + time '11:00') at time zone 'America/Sao_Paulo', 'agendado')
on conflict (id) do nothing;
