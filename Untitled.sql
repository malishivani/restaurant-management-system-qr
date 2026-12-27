USE bank_software;

UPDATE employees
SET password_hash = '$2a$12$X.KrzS6RAp2ZWByBxj5PXu8T7JUIzOIRie5ATYX.wu5.uIC.C44WW'
WHERE username = 'admin'
AND employee_id = 'ADM001';