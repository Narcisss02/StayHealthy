import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import TaskForm from "../components/TaskForm.jsx";
import {
  deleteAntrenament,
  fetchAntrenament,
  fetchCategorii,
  updateAntrenament,
} from "../api.js";
import { ETICHETE_DIFICULTATE } from "../constants.js";
import styles from "./AntrenamentDetaliuPage.module.css";

export default function AntrenamentDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [antrenament, setAntrenament] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchAntrenament(id), fetchCategorii()])
      .then(([dateAntrenament, dateCategorii]) => {
        if (!ignore) {
          setAntrenament(dateAntrenament);
          setCategorii(dateCategorii);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSave(modificari) {
    const actualizat = await updateAntrenament(antrenament.id, modificari);
    setAntrenament(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi "${antrenament.titlu}"?`)) return;
    try {
      await deleteAntrenament(antrenament.id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă...
      </p>
    );
  }

  if (error && !antrenament) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Antrenamentul nu a putut fi încărcat: {error}
        </p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>Înapoi la listă</Link>

      {editare ? (
        <>
          <h2>Editează antrenament</h2>
          <TaskForm
            categorii={categorii}
            initial={antrenament}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
          <button className={styles.cancel} onClick={() => setEditare(false)}>
            Renunță
          </button>
        </>
      ) : (
        <>
          <h2
            className={antrenament.finalizat ? styles.done : undefined}
            data-testid="detail-title"
          >
            {antrenament.titlu}
          </h2>
          <dl className={styles.fields}>
            <dt>Dificultate</dt>
            <dd>
              <span className={`badge badge-${antrenament.dificultate}`}>
                {ETICHETE_DIFICULTATE[antrenament.dificultate]}
              </span>
            </dd>
            <dt>Categorie</dt>
            <dd>{antrenament.categorie_nume ?? "Fără categorie"}</dd>
            <dt>Status</dt>
            <dd>{antrenament.finalizat ? "Finalizat" : "Planificat"}</dd>
            <dt>Creat la</dt>
            <dd>{new Date(antrenament.created_at).toLocaleString("ro-RO")}</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              className="btn"
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editează
            </button>
            <button
              className="btn-danger"
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}
