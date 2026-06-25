const { ObjectId } = require('mongodb');
const { getDB } = require('../config/database');

async function createProvider(req, res) {
  try {
    const { nombre, especialidad, telefono, zona, disponible, serviceId } = req.body;

    if (!nombre || !especialidad || !telefono || !zona || !serviceId) {
      return res.status(400).json({
        message: 'Nombre, especialidad, teléfono, zona y ID de servicio son obligatorios'
      });
    }
      
      if (!ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        message: 'ID de servicio inválido. Debe ser un ObjectId válido'
      });
    }

    const db = getDB();
    const providersCollection = db.collection('providers');

    const newProvider = {
      nombre,
      especialidad,
      telefono,
      zona,
      serviceId: new ObjectId(serviceId),
      disponible: disponible ?? true,
      createdAt: new Date()
    };

    const result = await providersCollection.insertOne(newProvider);

    res.status(201).json({
      message: 'Profesional creado correctamente',
      providerId: result.insertedId
    });

  } catch (error) {
    console.error('Error creando profesional:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

async function getProviders(req, res) {
  try {
    const db = getDB();
    const providersCollection = db.collection('providers');

    const providers = await providersCollection.find().toArray();

    res.status(200).json(providers);

  } catch (error) {
    console.error('Error obteniendo profesionales:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

async function updateProvider(req, res) {
  try {
    const { id } = req.params;
    const { nombre, especialidad, telefono, zona, disponible } = req.body;

    const db = getDB();
    const providersCollection = db.collection('providers');

    const result = await providersCollection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          nombre,
          especialidad,
          telefono,
          zona,
          disponible
        }
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: 'Profesional no encontrado'
      });
    }

    res.status(200).json({
      message: 'Profesional actualizado correctamente'
    });

  } catch (error) {
    console.error('Error actualizando profesional:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

async function deleteProvider(req, res) {
  try {
    const { id } = req.params;

    const db = getDB();
    const providersCollection = db.collection('providers');

    const result = await providersCollection.deleteOne({
      _id: new ObjectId(id)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: 'Profesional no encontrado'
      });
    }

    res.status(200).json({
      message: 'Profesional eliminado correctamente'
    });

  } catch (error) {
    console.error('Error eliminando profesional:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

// NUEVA FUNCIÓN Obtener profesionales disponibles para una fecha

async function getAvailableProviders(req, res) {
  try {
    const { serviceId, fecha } = req.params;

    const db = getDB();
    const providersCollection = db.collection('providers');
    const bookingsCollection = db.collection('bookings');

    const busyBookings = await bookingsCollection.find({
      fecha,
      estado: { $ne: 'cancelada' }
    }).toArray();

    const busyProviderIds = busyBookings.map((booking) => booking.providerId);

    if (!ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        message: 'ID de servicio inválido. Debe ser un ObjectId válido'
      });
    }
    
    const availableProviders = await providersCollection.find({
      serviceId: new ObjectId(serviceId),
      disponible: true,
      _id: { $nin: busyProviderIds.map((id) => new ObjectId(id)) }
    }).toArray();

    res.status(200).json(availableProviders);

  } catch (error) {
    console.error('Error obteniendo profesionales disponibles:', error);

    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

// NUEVA FUNCIÓN Obtener profesionales por servicio
async function getProvidersByService(req, res) {
  try {
    const { serviceId } = req.params;

    const db = getDB();

    const providersCollection = db.collection('providers');

   if (!ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        message: 'ID de servicio inválido. Debe ser un ObjectId válido'
      });
    }
   
   
    const providers = await providersCollection.find({
      serviceId
    }).toArray();

    res.status(200).json(providers);

  } catch (error) {
    console.error('Error obteniendo profesionales por servicio:', error);

    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

module.exports = {
  createProvider,
  getProviders,
  updateProvider,
  deleteProvider,
  getAvailableProviders,
  getProvidersByService
};