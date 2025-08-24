import { body, validationResult } from 'express-validator';
import {
  obtenerTodosConTipo,
  obtenerTiposSangre,
  crear,
  actualizar,
  eliminar
} from '../models/estudiantes.model.js';

// Regex: E001..E999
export const carnetRegex = /^E(00[1-9]|0[1-9][0-9]|[1-9][0-9]{2})$/;

export async function vistaListado(req, res, next) {
  try {
    const [estudiantes, tipos] = await Promise.all([
      obtenerTodosConTipo(),
      obtenerTiposSangre()
    ]);
    res.render('index', { estudiantes, tipos, msg: req.query.msg || null, error: null });
  } catch (e) { next(e); }
}

const validaciones = [
  body('carne').matches(carnetRegex).withMessage('El carnet debe tener formato E001 a E999'),
  body('nombres').trim().notEmpty().withMessage('Nombres es requerido'),
  body('apellidos').trim().notEmpty().withMessage('Apellidos es requerido'),
  body('correo_electronico').isEmail().withMessage('Correo inválido'),
  body('id_tipo_sangre').isInt({ min: 1 }).withMessage('Seleccione un tipo de sangre válido'),
  body('fecha_nacimiento').isISO8601().withMessage('Fecha inválida (YYYY-MM-DD)')
];

export const crearEstudiante = [
  ...validaciones,
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      try {
        const [estudiantes, tipos] = await Promise.all([
          obtenerTodosConTipo(),
          obtenerTiposSangre()
        ]);
        return res.status(400).render('index', {
          estudiantes, tipos, msg: null,
          error: errores.array().map(e => e.msg).join('. ')
        });
      } catch (e) { return next(e); }
    }
    try { await crear(req.body); res.redirect('/?msg=creado'); } catch (e) { next(e); }
  }
];

export const actualizarEstudiante = [
  ...validaciones,
  async (req, res, next) => {
    const errores = validationResult(req);
    const id = Number(req.params.id);
    if (!errores.isEmpty()) {
      try {
        const [estudiantes, tipos] = await Promise.all([
          obtenerTodosConTipo(),
          obtenerTiposSangre()
        ]);
        return res.status(400).render('index', {
          estudiantes, tipos, msg: null,
          error: errores.array().map(e => e.msg).join('. ')
        });
      } catch (e) { return next(e); }
    }
    try { await actualizar(id, req.body); res.redirect('/?msg=actualizado'); } catch (e) { next(e); }
  }
];

export async function eliminarEstudiante(req, res, next) {
  try { await eliminar(Number(req.params.id)); res.redirect('/?msg=eliminado'); }
  catch (e) { next(e); }
}
