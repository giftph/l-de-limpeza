-- Fictitious data for development and the portfolio demo ONLY.
-- Never run against the real company database. Never copy real customer data here.
-- Idempotent: fixed ids + "on conflict do nothing".

insert into public.services (id, name, description) values
  ('00000000-0000-4000-8000-000000000001', 'Limpeza pré e pós mudança', 'Limpeza do imóvel antes da entrada ou depois da saída.'),
  ('00000000-0000-4000-8000-000000000002', 'Limpeza pós obra', 'Remoção de poeira e resíduos depois de obra ou reforma.'),
  ('00000000-0000-4000-8000-000000000003', 'Limpeza comercial e residencial', 'Limpeza de casas, apartamentos e espaços comerciais.'),
  ('00000000-0000-4000-8000-000000000004', 'Limpeza comercial diária ou mensal', 'Contrato recorrente para empresas.'),
  ('00000000-0000-4000-8000-000000000005', 'Limpeza de eventos', 'Antes, durante e após eventos.'),
  ('00000000-0000-4000-8000-000000000006', 'Limpeza de escritórios', 'Escritórios e locais de trabalho.')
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
  ('00000000-0000-4000-8000-000000000205', 'Evento Teste', '5562900000005', 'Bairro Exemplo D')
on conflict (id) do nothing;

insert into public.quote_requests
  (id, customer_id, service_id, property_type, area_m2, desired_date, notes, consent_at, status)
values
  ('00000000-0000-4000-8000-000000000301', '00000000-0000-4000-8000-000000000201', '00000000-0000-4000-8000-000000000002',
   'Casa', 120, current_date + 5, 'Obra terminou semana passada.', now() - interval '1 hour', 'novo'),
  ('00000000-0000-4000-8000-000000000302', '00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000001',
   'Apartamento', 65, current_date + 10, null, now() - interval '1 day', 'em_analise'),
  ('00000000-0000-4000-8000-000000000303', '00000000-0000-4000-8000-000000000203', '00000000-0000-4000-8000-000000000004',
   'Escritório', 200, current_date + 3, 'Limpeza diária, segunda a sexta.', now() - interval '2 days', 'enviado'),
  ('00000000-0000-4000-8000-000000000304', '00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000003',
   'Casa', 90, current_date + 1, null, now() - interval '4 days', 'aprovado'),
  ('00000000-0000-4000-8000-000000000305', '00000000-0000-4000-8000-000000000205', '00000000-0000-4000-8000-000000000005',
   'Salão de eventos', 300, current_date + 2, 'Evento no sábado à noite.', now() - interval '5 days', 'aprovado'),
  ('00000000-0000-4000-8000-000000000306', '00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000006',
   'Escritório', 40, current_date - 3, null, now() - interval '10 days', 'recusado')
on conflict (id) do nothing;

insert into public.quote_items (id, request_id, description, quantity, unit_price_cents) values
  ('00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000000303', 'Limpeza diária (mês)', 1, 350000),
  ('00000000-0000-4000-8000-000000000402', '00000000-0000-4000-8000-000000000303', 'Material de limpeza', 1, 40000),
  ('00000000-0000-4000-8000-000000000403', '00000000-0000-4000-8000-000000000304', 'Limpeza residencial por m²', 90, 450),
  ('00000000-0000-4000-8000-000000000404', '00000000-0000-4000-8000-000000000305', 'Limpeza antes do evento', 1, 60000),
  ('00000000-0000-4000-8000-000000000405', '00000000-0000-4000-8000-000000000305', 'Limpeza após o evento', 1, 80000)
on conflict (id) do nothing;

-- Times in Brasília time (company opens at 07:30).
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
