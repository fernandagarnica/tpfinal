import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { db } from "../api/firebaseConfig";
import { doc, getDoc, deleteDoc} from "firebase/firestore";
import { Button, Container, Card } from "react-bootstrap";

function Detalle() {
  const { id } = useParams();
  console.log("id recibido:", id);
  const navigate = useNavigate();
  const [receta, setReceta] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerReceta = async () => {
      try {
        const docRef = doc(db, "recetas", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setReceta({ id: docSnap.id, ...docSnap.data() });
        } else {
          alert("La receta no existe o fue eliminada.");
          navigate("/");
        }
      } catch (error) {
        console.error("Error al obtener la receta:", error);
        alert("Ocurrió un error al cargar la receta.");
      } finally {
        setCargando(false);
      }
    };

    obtenerReceta();
  }, [id, navigate]);

  const eliminarReceta = async () => {
    if (window.confirm("¿Estás seguro de que deseas eliminar esta receta?")) {
        await deleteDoc(doc(db, "recetas", id));
        alert("Receta eliminada exitosamente");
        navigate("/");
    }
    };

  if (cargando) return <p className="text-center mt-5">Cargando receta...</p>;
  return (
    <Container className="mt-4" style={{ maxWidth: '600px' }}>
      {receta && (
        <Card className="p-3 text-center">
            {receta.imagen && (
                <Card.Img 
            src={receta.imagen}
            alt={receta.nombre}
            style={{
                borderRadius: '12px',
                maxHeight: '300px',
                objectFit: 'cover',
                marginBottom: '15px',
            }}
            />
            )}
    <h3 className="fw-semibold">{receta.nombre}</h3>
    <hr />
    <p>
        <strong>Ingredientes:</strong>
        <br />
        {receta.ingredientes}
    </p>
    <p>
        <strong>Instrucciones:</strong>
        <br />
        {receta.instrucciones}
    </p>
    <div className="d-flex justify-content-center gap-3 mt-3"></div>
      <button variant="secondary" onClick={() => navigate("/")}>
        Volver
      </button>
        <button variant="danger" onClick={eliminarReceta}>
        Eliminar
     </button>
    </Card>
        )}
    </Container>
    );
}
export default Detalle;
