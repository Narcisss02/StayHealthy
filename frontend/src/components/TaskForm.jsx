import { useState } from "react";
import { DIFICULTATI } from "../constants.js";
import styles from "./TaskForm.module.css";

const TITLU_MAX = 100;
const GOL = { titlu: "", dificultate: "mediu", categorie_id: null, finalizat: false };

export default function TaskForm({
  categorii = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [titlu, setTitlu] = useState(initial.titlu);
  const [dificultate, setDificultate] = useState(initial.dificultate);
  const [categorieId, setCategorieId] = useState(initial.categorie_id ?? null);
  const [finalizat, setFinalizat] = useState(Boolean(initial.finalizat));
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = titlu.trim();
    if (t === "") return "Titlul este obligatoriu.";
    if (t.length > TITLU_MAX) return `Titlul are maximum ${TITLU_MAX} de caractere.`;
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }
    setEroare("");
    setTrimite(true);

    try {
      await onSubmit({
        titlu: titlu.trim(),
        dificultate,
        categorie_id: categorieId,
        finalizat,
      });
      if (resetDupaSalvare) {
        setTitlu(GOL.titlu);
        setDificultate(GOL.dificultate);
        setCategorieId(GOL.categorie_id);
        setFinalizat(GOL.finalizat);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Titlu
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Sesiune Yoga"
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        Dificultate
        <select
          value={dificultate}
          onChange={(e) => setDificultate(e.target.value)}
          data-testid="form-dificultate"
        >
          {DIFICULTATI.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Categorie
        <select
          value={categorieId ?? ""}
          onChange={(e) =>
            setCategorieId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-categorie_id"
        >
          <option value="">Fără categorie</option>
          {categorii.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nume}
            </option>
          ))}
        </select>
      </label>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={finalizat}
            onChange={(e) => setFinalizat(e.target.checked)}
            data-testid="form-finalizat"
          />
          Finalizat
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
        {trimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}
