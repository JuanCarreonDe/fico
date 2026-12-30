-- Agrega el origen 'voice' para distinguir transacciones dictadas por voz
-- (app/api/ingest sin campo `app`) de las notificaciones bancarias ('auto')
-- y de las creadas manualmente en la app ('manual').

alter type public.transaction_source add value if not exists 'voice';

comment on column public.transactions.source is
  'Origen de la transaccion: manual (creada en la app), auto (ingesta de notificacion bancaria) o voice (nota de voz / entrada directa).';
