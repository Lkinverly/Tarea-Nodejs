import { Router } from 'express';
import {
  vistaListado,
  crearEstudiante,
  actualizarEstudiante,
  eliminarEstudiante
} from '../controllers/estudiantes.controller.js';

const router = Router();

router.get('/', vistaListado);
router.post('/estudiantes', crearEstudiante);
router.put('/estudiantes/:id', actualizarEstudiante);
router.delete('/estudiantes/:id', eliminarEstudiante);

export default router;
