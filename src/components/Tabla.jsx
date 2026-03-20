// importamos hooks
import { useEffect, useState } from 'react';

// componentes bootstrap
import { Table, Container } from 'react-bootstrap';

function Tabla() {
  // estado donde guardamos los usuarios
  const [users, setUsers] = useState([]);

  // useEffect se ejecuta cuando el componente se carga
  useEffect(() => {
    // consumo de API
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json()) // convertimos a json
      .then((data) => setUsers(data)); // guardamos datos en el estado
  }, []); // [] = solo se ejecuta una vez

  return (
    <Container className="mt-4">
      <h2>Tabla de Usuarios</h2>

      {/* tabla con estilos de bootstrap */}
      <Table striped bordered>
        {/* encabezado */}
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Ciudad</th>
          </tr>
        </thead>

        {/* cuerpo de la tabla */}
        <tbody>
          {/* recorremos los datos */}
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.address.city}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default Tabla;
