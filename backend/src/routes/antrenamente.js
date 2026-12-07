import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaAntrenament } from "../validation.js";

const router = Router();

// Etapa 10: utilizator demo fix
const DEMO_USER_ID = 1;

// LEFT JOIN cu categorii, ca răspunsul să conțină și numele categoriei
const SELECT_ANTRENAMENT = `
  SELECT a.id, a.titlu, a.finalizat, a.dificultate, a.progres, a.categorie_id,
         c.nume AS categorie_nume, a.created_at
  FROM antrenamente a
  LEFT JOIN categorii c ON c.id = a.categorie_id
`;

function mapAntrenament(row) {
  return { ...row, finalizat: Boolean(row.finalizat) };
}

async function getAntrenament(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_ANTRENAMENT} WHERE a.id = ? AND a.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapAntrenament(rows[0]) : null;
}

async function loadAntrenament(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const antrenament = await getAntrenament(id, DEMO_USER_ID);
  if (!antrenament) {
    res.status(404).json({ error: "Antrenamentul nu există" });
    return null;
  }
  return antrenament;
}

// GET /antrenamente
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_ANTRENAMENT} WHERE a.user_id = ? ORDER BY a.finalizat ASC, a.created_at DESC, a.id DESC`,
    [DEMO_USER_ID]
  );
  res.json(rows.map(mapAntrenament));
});

// GET /antrenamente/:id
router.get("/:id", async (req, res) => {
  const antrenament = await loadAntrenament(req, res);
  if (antrenament) res.json(antrenament);
});

// POST /antrenamente
router.post("/", async (req, res) => {
  const { erori, date } = valideazaAntrenament(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const [result] = await pool.query(
    `INSERT INTO antrenamente (user_id, categorie_id, titlu, finalizat, dificultate, progres)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [DEMO_USER_ID, date.categorie_id, date.titlu, date.finalizat, date.dificultate, date.progres]
  );
  res.status(201).json(await getAntrenament(result.insertId, DEMO_USER_ID));
});

// PATCH /antrenamente/:id
router.patch("/:id", async (req, res) => {
  const antrenament = await loadAntrenament(req, res);
  if (!antrenament) return;

  const { erori, date } = valideazaAntrenament(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE antrenamente SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), antrenament.id, DEMO_USER_ID]
  );
  res.json(await getAntrenament(antrenament.id, DEMO_USER_ID));
});

// DELETE /antrenamente/:id
router.delete("/:id", async (req, res) => {
  const antrenament = await loadAntrenament(req, res);
  if (!antrenament) return;

  await pool.query("DELETE FROM antrenamente WHERE id = ? AND user_id = ?", [
    antrenament.id,
    DEMO_USER_ID,
  ]);
  res.status(204).end();
});

export default router;
