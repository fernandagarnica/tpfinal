import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { db } from "../api/firebaseConfig";
import { addDoc, updateDoc, doc, getDoc, collection } from "firebase/firestore";
import { Form, Button, Container, Card } from "react-bootstrap";

function CrearEditar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [modoEdicion, setModoEdicion] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (id) {
      setModoEdicion(true);
      obtenerReceta(id);
    } else {
      setModoEdicion(false);
    }
  }, [id]);

  const obtenerReceta = async (id) => {
    try {
      const docRef = doc(db, "recetas", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const receta = docSnap.data();
        setValue("nombre", receta.nombre);
        setValue("ingredientes", receta.ingredientes);
        setValue("instrucciones", receta.instrucciones);
      }
    } catch (error) {
      console.error("Error al obtener receta:", error);
    }
  };

  const onSubmit = async (data) => {
    try {
      if (modoEdicion) {
        const recetaRef = doc(db, "recetas", id);
        await updateDoc(recetaRef, data);
        alert("Receta actualizada correctamente ✨");
      } else {
        const recetasRef = collection(db, "recetas");
        await addDoc(recetasRef, data);
        alert("Receta agregada exitosamente 🍰");
      }
      reset();
      navigate("/");
    } catch (error) {
      console.error("Error al guardar receta:", error);
      alert("Ocurrió un error al guardar la receta.");
    }
  };

  return (
    <Container style={{ maxWidth: "600px" }}>
      <Card className="p-4 shadow-sm border-0">
        <h2 className="text-center mb-4">
          {modoEdicion ? "Editar Receta" : "Nueva Receta"}
        </h2>

        <Form onSubmit={handleSubmit(onSubmit)}>
          {/* Nombre */}
          <Form.Group className="mb-3" controlId="nombre">
            <Form.Label>Nombre de la receta</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ej: Tarta de frutillas"
              {...register("nombre", { required: "El nombre es obligatorio" })}
            />
            {errors.nombre && (
              <Form.Text className="text-danger">
                {errors.nombre.message}
              </Form.Text>
            )}
          </Form.Group>

          {/* Ingredientes */}
          <Form.Group className="mb-3" controlId="ingredientes">
            <Form.Label>Ingredientes</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Ej: Harina, azúcar, huevos..."
              {...register("ingredientes", {
                required: "Los ingredientes son obligatorios",
                minLength: {
                  value: 10,
                  message: "Debe tener al menos 10 caracteres",
                },
              })}
            />
            {errors.ingredientes && (
              <Form.Text className="text-danger">
                {errors.ingredientes.message}
              </Form.Text>
            )}
          </Form.Group>

          {/* Instrucciones */}
          <Form.Group className="mb-3" controlId="instrucciones">
            <Form.Label>Instrucciones</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              placeholder="Describe los pasos de preparación..."
              {...register("instrucciones", {
                required: "Las instrucciones son obligatorias",
                minLength: {
                  value: 10,
                  message: "Debe tener al menos 10 caracteres",
                },
              })}
            />
            {errors.instrucciones && (
              <Form.Text className="text-danger">
                {errors.instrucciones.message}
              </Form.Text>
            )}
          </Form.Group>

          <div className="text-center">
            <Button type="submit" variant="primary" className="px-4">
              {modoEdicion ? "Actualizar Receta" : "Guardar Receta"}
            </Button>
            <Button
              variant="secondary"
              className="ms-3 px-4"
              onClick={() => navigate("/")}
            >
              Cancelar
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
}

export default CrearEditar;
