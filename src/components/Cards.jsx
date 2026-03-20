// hooks
import { useEffect, useState } from 'react';

// bootstrap
import { Card, Button, Container, Row, Col } from 'react-bootstrap';

// navegación
import { useNavigate } from 'react-router-dom';

function Cards() {
  // estado para pokemones
  const [pokemons, setPokemons] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    // primera petición
    fetch('https://pokeapi.co/api/v2/pokemon?limit=8')
      .then((res) => res.json())
      .then((data) => {
        // aquí hacemos varias peticiones para obtener imágenes
        const detalles = data.results.map((p) =>
          fetch(p.url).then((res) => res.json())
        );

        // esperamos todas
        Promise.all(detalles).then((results) => {
          setPokemons(results);
        });
      });
  }, []);

  return (
    <Container className="mt-4">
      <h2>Pokémon Cards</h2>

      <Row>
        {pokemons.map((p) => (
          <Col md={3} key={p.id} className="mb-3">
            <Card>
              {/* imagen del pokemon */}
              <Card.Img variant="top" src={p.sprites.front_default} />

              <Card.Body>
                {/* nombre */}
                <Card.Title>{p.name}</Card.Title>

                {/* botón */}
                <Button variant="primary" onClick={() => navigate('/')}>
                  Ver más
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Cards;
