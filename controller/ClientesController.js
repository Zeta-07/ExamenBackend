import { json, Op, where } from "sequelize";
import { ClienteModel } from "../models/ClienteModel.js";

export const getClientes = async (req, res) => {
  try {
    const cliente = await ClienteModel.findAll();
    return res.status(200).json(cliente);
  } catch (error) {
    return res.status(500).json({ error: "Error" });
  }
};

export const createCliente = async (req, res) => {
  try {
    const { nombres, apellidos, correo, telefono, direccion, ciudad } = req.body;
    if (!nombres || !apellidos || !correo || !telefono || !direccion || !ciudad) {
      return res.status(400).json({
        error: "Faltan datos obligatorios",
      });
    }

    const newCliente = await ClienteModel.create({
      nombres,
      apellidos,
      correo,
      telefono,
      direccion,
      ciudad,
    });
    return res.status(201).json(newCliente);
  } catch (error) {
    return res.status(500).json({ error: "Error" });
  }
};

export const getClienteByNombreOApellido = async (req, res) => {
  try {
    const { busqueda } = req.params;

    const clientes = await ClienteModel.findAll({
      where: {
        [Op.or]: [
          {
            nombres: {
              [Op.like]: `%${busqueda}%`,
            },
          },
          {
            apellidos: {
              [Op.like]: `%${busqueda}%`,
            },
          },
        ],
      },
    });

    return res.status(200).json(clientes);
  } catch (error) {
    return res.status(500).json({ error: "Error" });
  }
};

export const updateCliente = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombres, apellidos, correo, telefono, direccion, ciudad } = req.body;
    const cliente = await ClienteModel.findByPk(id);
    if (!cliente) {
      return res.status(404).json({ error: "No encontrado" });
    }
    const clienteU = await cliente.update({
        nombres, apellidos, correo, telefono, direccion, ciudad
    });
    return res.status(201).json(clienteU);
  } catch (error) {
    return res.status(500).json({ error: "Error" });
  }
};

export const deleteCliente = async (req, res) => {
  try {
    const { id } = req.params;
    const cliente = await ClienteModel.findByPk(id);
    if (!cliente) {
      return res.status(404).json({ error: "No encontrado" });
    }
    await cliente.destroy();
    return res.status(201).json({ info: "Eliminado" });
  } catch (error) {
    return res.status(500).json({ error: "Error" });
  }
};
