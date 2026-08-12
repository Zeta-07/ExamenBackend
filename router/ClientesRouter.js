import { Router } from "express";
import { createCliente, deleteCliente, getClienteByNombreOApellido, getClientes, updateCliente } from "../controller/ClientesController.js";

const router = Router();

router.get('/clientes', getClientes);
router.get('/clientes/buscar/:busqueda', getClienteByNombreOApellido);
router.post('/clientes', createCliente);
router.put('/clientes/:id', updateCliente);
router.delete('/clientes/:id', deleteCliente);

export default router;