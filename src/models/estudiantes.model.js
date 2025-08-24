import { pool } from '../db.js';

export async function obtenerTodosConTipo() {
  const [rows] = await pool.query(
    `SELECT e.id_estudiante, e.carne, e.nombres, e.apellidos, e.direccion,
            e.telefono, e.correo_electronico, e.id_tipo_sangre, ts.sangre, e.fecha_nacimiento
     FROM estudiantes e
     JOIN tipos_sangre ts ON e.id_tipo_sangre = ts.id_tipo_sangre
     ORDER BY e.id_estudiante DESC`
  );
  return rows;
}

export async function obtenerTiposSangre() {
  const [rows] = await pool.query(
    `SELECT id_tipo_sangre, sangre FROM tipos_sangre ORDER BY sangre ASC`
  );
  return rows;
}

export async function crear(data) {
  const { carne, nombres, apellidos, direccion, telefono, correo_electronico, id_tipo_sangre, fecha_nacimiento } = data;
  await pool.query(
    `INSERT INTO estudiantes (carne, nombres, apellidos, direccion, telefono, correo_electronico, id_tipo_sangre, fecha_nacimiento)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [carne, nombres, apellidos, direccion, telefono, correo_electronico, id_tipo_sangre, fecha_nacimiento]
  );
}

export async function actualizar(id, data) {
  const { carne, nombres, apellidos, direccion, telefono, correo_electronico, id_tipo_sangre, fecha_nacimiento } = data;
  await pool.query(
    `UPDATE estudiantes
     SET carne=?, nombres=?, apellidos=?, direccion=?, telefono=?, correo_electronico=?, id_tipo_sangre=?, fecha_nacimiento=?
     WHERE id_estudiante=?`,
    [carne, nombres, apellidos, direccion, telefono, correo_electronico, id_tipo_sangre, fecha_nacimiento, id]
  );
}

export async function eliminar(id) {
  await pool.query(`DELETE FROM estudiantes WHERE id_estudiante=?`, [id]);
}
