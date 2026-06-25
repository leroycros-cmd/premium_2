const { ObjectId } = require('mongodb');
const { getDB } = require('../config/database');

async function createBooking(req, res) {
  try {
     const {
      clienteNombre,
      clienteTelefono,
      serviceId,
      providerId,
      fecha,
      hora,
      direccion,
      descripcionProblema
    } = req.body;

    if (!clienteNombre || !clienteTelefono || !serviceId || !providerId || !fecha || !hora || !direccion) {
      return res.status(400).json({
        message: 'Cliente, teléfono, servicio, profesional, fecha, hora y dirección son obligatorios'
      });
    }
    
    if (!ObjectId.isValid(serviceId) || !ObjectId.isValid(providerId)) {
      return res.status(400).json({
        message: 'IDs de servicio o profesional inválidos. Deben ser ObjectId válidos'
      });
    }

    const db = getDB();
    const bookingsCollection = db.collection('bookings');
    const providerBusy = await bookingsCollection.findOne({
  providerId,
  fecha,
  estado: { $ne: 'cancelada' }
});

if (providerBusy) {
  return res.status(400).json({
    message: 'Este profesional ya está ocupado para esa fecha'
  });
}
  const newBooking = {
  clienteNombre,
  clienteTelefono,
  serviceId: new ObjectId(serviceId),
  providerId: new ObjectId(providerId),
  fecha,
  hora,
  direccion,
  descripcionProblema,
  estado: 'pendiente',
  createdAt: new Date()
};

    const result = await bookingsCollection.insertOne(newBooking);

    res.status(201).json({
      message: 'Reserva creada correctamente',
      bookingId: result.insertedId
    });

  } catch (error) {
    console.error('Error creando reserva:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

async function getBookings(req, res) {
  try {
   
    const db = getDB();

    const bookingsCollection = db.collection('bookings');
    const servicesCollection = db.collection('services');
    const providersCollection = db.collection('providers');

    const bookings = await bookingsCollection.find().toArray();

    const bookingsWithDetails = await Promise.all(
      bookings.map(async (booking) => {
       const service = await servicesCollection.findOne({
          _id: booking.serviceId
        });

       const provider = await providersCollection.findOne({
         _id: booking.providerId
          });

        return {
          _id: booking._id.toString(),
          clienteNombre: booking.clienteNombre,
          clienteTelefono: booking.clienteTelefono,
          serviceId: booking.serviceId ? booking.serviceId.toString() : null,
          providerId: booking.providerId ? booking.providerId.toString() : null,
          servicio: service ? service.nombre : 'Servicio no encontrado',
          profesional: provider ? provider.nombre : 'Profesional no encontrado',
          especialidad: provider ? provider.especialidad : null,
          fecha: booking.fecha,
          hora: booking.hora,
          direccion: booking.direccion,
          descripcionProblema: booking.descripcionProblema,
          estado: booking.estado,
          createdAt: booking.createdAt,
          updatedAt: booking.updatedAt
        };
      })
    );

    res.status(200).json(bookingsWithDetails);

  } catch (error) {
    console.error('Error obteniendo reservas:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

async function updateBooking(req, res) {
  try {
    const { id } = req.params;

    const {
      clienteNombre,
      clienteTelefono,
      serviceId,
      providerId,
      fecha,
      hora,
      direccion,
      descripcionProblema,
      estado
    } = req.body;
     
      if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'ID de reserva inválido. Debe ser un ObjectId válido'
      });
    }

    if ((serviceId && !ObjectId.isValid(serviceId)) || (providerId && !ObjectId.isValid(providerId))) {
      return res.status(400).json({
        message: 'IDs de servicio o profesional inválidos. Deben ser ObjectId válidos'
      });
    }

    const db = getDB();
    const bookingsCollection = db.collection('bookings');

    const updateData = {
        clienteNombre,
      clienteTelefono,
      fecha,
      hora,
      direccion,
      descripcionProblema,
      estado,
      updatedAt: new Date()
    };

    if (serviceId) {
      updateData.serviceId = new ObjectId(serviceId);
    }

    if (providerId) {
      updateData.providerId = new ObjectId(providerId);
    }

     const result = await bookingsCollection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: updateData
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: 'Reserva no encontrada'
      });
    }

    res.status(200).json({
      message: 'Reserva actualizada correctamente'
    });

  } catch (error) {
    console.error('Error actualizando reserva:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

async function deleteBooking(req, res) {
  try {
    const { id } = req.params;

    const db = getDB();
    const bookingsCollection = db.collection('bookings');

    const result = await bookingsCollection.deleteOne({
      _id: new ObjectId(id)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: 'Reserva no encontrada'
      });
    }

    res.status(200).json({
      message: 'Reserva eliminada correctamente'
    });

  } catch (error) {
    console.error('Error eliminando reserva:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}
   // NUEVA FUNCIÓN Cancelar reserva
async function cancelBooking(req, res) {
  try {
    const { id } = req.params;

    const db = getDB();
    const bookingsCollection = db.collection('bookings');

    const result = await bookingsCollection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          estado: 'cancelada',
          updatedAt: new Date()
        }
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: 'Reserva no encontrada'
      });
    }

    res.status(200).json({
      message: 'Reserva cancelada correctamente'
    });

  } catch (error) {
    console.error('Error cancelando reserva:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

module.exports = {
  createBooking,
  getBookings,
  updateBooking,
  deleteBooking,
  cancelBooking
};