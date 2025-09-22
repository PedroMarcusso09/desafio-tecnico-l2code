-- 1) Quantidade de horas que cada professor tem comprometido em aulas
SELECT 
    p.id AS professor_id,
    p.name AS professor_nome,
    SUM(EXTRACT(EPOCH FROM (cs.end_time - cs.start_time)) / 3600) AS horas_total
FROM PROFESSOR p
JOIN SUBJECT s ON s.taught_by = p.id
JOIN CLASS c ON c.subject_id = s.id
JOIN CLASS_SCHEDULE cs ON cs.class_id = c.id
GROUP BY p.id, p.name
ORDER BY horas_total DESC;

-- 2) Lista de salas com horários livres e ocupados
SELECT 
    r.id AS sala_id,
    r.name AS sala_nome,
    cs.day_of_week,
    cs.start_time,
    cs.end_time,
    CASE 
        WHEN cs.id IS NOT NULL THEN 'Ocupada'
        ELSE 'Livre'
    END AS status
FROM ROOM r
LEFT JOIN CLASS_SCHEDULE cs ON cs.room_id = r.id
ORDER BY r.id, cs.day_of_week, cs.start_time;
