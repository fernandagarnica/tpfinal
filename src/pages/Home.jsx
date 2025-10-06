import React from 'react'
import {useEffect, useState} from 'react'
import {collection, onSnapshot, doc, deleteDoc} from 'firebase/firestore'
import {db} from '../api/firebaseConfig'
import {Button, Card, Row, Col, Form, Container, CardBody} from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Home() {
  const [recetas, setRecetas] = useState([])
  const [busqueda, setBusqueda] = useState('')

  useEffect(() => {
    const recetasRef = collection(db, 'recetas')
    const unsubscribe = onSnapshot(recetasRef, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({id: doc.id, ...doc.data()}));
      setRecetas(data);
    });
    return () => unsubscribe();
  }, []);

  const recetasFiltradas = recetas.filter((r) =>
    r.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const eliminarReceta = async (id) => {
    const confirmacion = window.confirm('¿Estás seguro de que deseas eliminar esta receta?');
    if (confirmacion) {
      try {
        await deleteDoc(doc(db, 'recetas', id));
        alert('Receta eliminada exitosamente');
      } catch (error) {
        console.error('Error al eliminar la receta: ', error);
        alert('Hubo un error al eliminar la receta');
      }
    }
  };

  return (
    <Container>
      <h1 className = "mb-4 text-center">Recetario</h1>
      <Form className="mb-4 text-center">
        <Form.Control
        type = "text"
        placeholder = "Buscar receta..."
        value = {busqueda}
        onChange = {(e) => setBusqueda(e.target.value)}
        className= "w-75 mx-auto shadow-sm"
        />
      </Form>
      {recetasFiltradas.length === 0 ? (
        <p className="text-center text-muted">No hay recetas para mostrar.</p>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-4">
          {recetasFiltradas.map((receta) => (
            <Col key={receta.id}>
              <Card className="h-100 shadow-sm border-0">
                <CardBody>
                  <Card.Title className="fw-bold">{receta.nombre}</Card.Title>
                  <Card.Text>
                    <strong>Ingredientes:</strong>
                    {receta.ingredientes.slice(0, 50)}...
                  </Card.Text>
                  <div className="d-flex justify-content-between">
                    <Button
                      as={Link}
                      to={`/detalle/${receta.id}`}
                      variant="outline-primary"
                      size="sm"
                    >
                      Ver detalle
                    </Button>
                    <Button
                    as= {Link}
                    to= {`/editar/${receta.id}`}
                    variant= "outline-success"
                    size= "sm"
                    >
                      Editar
                    </Button>
                    <Button
                    onClick= {() => eliminarReceta(receta.id)}
                    variant='outline-danger'
                    size= "sm"
                    >
                      Eliminar
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default Home;