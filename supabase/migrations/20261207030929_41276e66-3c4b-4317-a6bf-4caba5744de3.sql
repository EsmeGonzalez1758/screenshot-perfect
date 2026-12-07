UPDATE public.portfolio_content AS content
SET sort_order = requested.sort_order
FROM (VALUES
  ('32577e27-419b-448f-b956-b0af7525ddb1'::uuid, 'Introducción a la Ciencia de Datos', 1),
  ('670ac447-8dbc-4cb2-b2e4-1ef5b2302e47'::uuid, 'Master in Frontend Assisted with AI', 2)
) AS requested(id, name, sort_order)
WHERE content.id = requested.id
  AND content.section = 'education'
  AND content.data->>'name' = requested.name
RETURNING content.id, content.data->>'name' AS name, content.sort_order;