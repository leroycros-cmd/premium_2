const { ObjectId } = require('mongodb');
const { getDB } = require('../config/database');

// CREAR SERVICIO (POST)
async function createService(req, res) {  // Creamos una función asíncrona porque MongoDB trabaja con promesas async function createService(req, res) {
  try {
    const { nombre, descripcion, precio } = req.body;    // Sacamos los datos que vienen desde Thunder Client o frontend 
    if (!nombre || !descripcion || !precio) {             // req.body contiene el JSON enviado por el usuario const { nombre, descripcion, precio } = req.body;
     
        return res.status(400).json({             
        message: 'Nombre, descripción y precio son obligatorios'
      });
    }

    const db = getDB();         // Obtenemos conexión con la base de datos const db = getDB();
    const servicesCollection = db.collection('services');

    const newService = {       // Creamos el objeto del nuevo servicio const newService = {
      nombre,
      descripcion,
      precio,
      createdAt: new Date()    // Guardamos fecha de creación
    };

    const result = await servicesCollection.insertOne(newService);

    res.status(201).json({
      message: 'Servicio creado correctamente',
      serviceId: result.insertedId
    });

  } catch (error) {
    console.error('Error creando servicio:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

           // OBTENER SERVICIOS (GET)

async function getServices(req, res) {
  try {
    const db = getDB();
    const servicesCollection = db.collection('services');

    const services = await servicesCollection.find().toArray();

    res.status(200).json(services);

  } catch (error) {
    console.error('Error obteniendo servicios:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

async function updateService(req, res) {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio } = req.body;

    const db = getDB();
    const servicesCollection = db.collection('services');

    const result = await servicesCollection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          nombre,
          descripcion,
          precio
        }
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: 'Servicio no encontrado'
      });
    }

    res.status(200).json({
      message: 'Servicio actualizado correctamente'
    });

  } catch (error) {
    console.error('Error actualizando servicio:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

   //eliminar servicio (DELETE)
async function deleteService(req, res) {

  try {

    // Obtenemos el ID desde la URL
    const { id } = req.params;


    // Conexión DB
    const db = getDB();

    const servicesCollection = db.collection('services');


    // Eliminamos servicio
    const result = await servicesCollection.deleteOne({

      _id: new ObjectId(id)

    });


    // Si no encontró documento
    if (result.deletedCount === 0) {

      return res.status(404).json({
        message: 'Servicio no encontrado'
      });

    }


    // Respuesta exitosa
    res.status(200).json({
      message: 'Servicio eliminado correctamente'
    });

  } catch (error) {

    console.error('Error eliminando servicio:', error);

    res.status(500).json({
      message: 'Error interno del servidor'
    });

  }

}
module.exports = {
  createService,
  getServices,
  updateService,
  deleteService
};