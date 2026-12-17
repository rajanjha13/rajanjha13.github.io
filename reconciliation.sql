-- SQLite example. Change the second payment reference to B to resolve both exceptions.
WITH invoices(id, amount) AS (VALUES ('A',500),('B',500)),
payments(payment_id, invoice_id, amount) AS (VALUES (1,'A',500),(2,'A',500)),
paid AS (SELECT invoice_id, SUM(amount) AS total FROM payments GROUP BY invoice_id)
SELECT i.id, i.amount, COALESCE(p.total,0) AS paid,
       i.amount - COALESCE(p.total,0) AS outstanding
FROM invoices i LEFT JOIN paid p ON i.id = p.invoice_id
WHERE i.amount <> COALESCE(p.total,0)
ORDER BY i.id;
