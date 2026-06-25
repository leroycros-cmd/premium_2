import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServiceCard from './components/ServiceCard'
import ProviderCard from './components/ProviderCard'
import Login from './components/Login'
import Register from './components/Register'

function App() {
  // ==============================
  // ESTADOS DE RESERVAS
  // Guarda la lista de reservas y controla si estoy editando una reserva existente.
  // editingBookingId guarda el _id real de MongoDB.
  // ==============================
  const [bookings, setBookings] = useState([])
  const [editingBookingId, setEditingBookingId] = useState(null)

  // ==============================
  // ESTADOS DE SELECCIÓN
  // Guardan el servicio y proveedor que el usuario selecciona antes de reservar.
  // ==============================
  const [selectedService, setSelectedService] = useState(null)
  const [selectedProvider, setSelectedProvider] = useState('')

  // ==============================
  // FORMULARIO DE RESERVA
  // Estos estados guardan lo que el usuario escribe en el formulario de reserva.
  // ==============================
  const [clientName, setClientName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [address, setAddress] = useState('')
  const [problemDescription, setProblemDescription] = useState('')

  // ==============================
  // DATOS DESDE MONGODB
  // Aquí guardamos servicios y proveedores que vienen del backend.
  // ==============================
  const [servicesFromDB, setServicesFromDB] = useState([])
  const [providersFromDB, setProvidersFromDB] = useState([])

  // ==============================
  // CRUD DE SERVICIOS
  // Estados usados por el administrador para crear o editar servicios.
  // ==============================
  const [serviceName, setServiceName] = useState('')
  const [serviceDescription, setServiceDescription] = useState('')
  const [servicePrice, setServicePrice] = useState('')
  const [editServiceId, setEditServiceId] = useState(null)

  // ==============================
  // CRUD DE PROVEEDORES
  // Estados usados por el administrador para crear o editar proveedores.
  // ==============================
  const [providerName, setProviderName] = useState('')
  const [providerSpecialty, setProviderSpecialty] = useState('')
  const [providerPhone, setProviderPhone] = useState('')
  const [providerZone, setProviderZone] = useState('')
  const [providerServiceId, setProviderServiceId] = useState('')
  const [editProviderId, setEditProviderId] = useState(null)

  // ==============================
  // LOGIN Y SESIÓN
  // isLoggedIn mantiene la sesión activa.
  // loggedUser guarda el usuario que inició sesión.
  // ==============================
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
  return sessionStorage.getItem('isLoggedIn') === 'true'
})

  const [showRegister, setShowRegister] = useState(false)

  const [loggedUser, setLoggedUser] = useState(() => {
  const savedUser = sessionStorage.getItem('loggedUser')
  return savedUser ? JSON.parse(savedUser) : null
})
  


  // ==============================
  // REGISTRO DE USUARIO
  // Envía los datos del registro al backend y MongoDB guarda el usuario.
  // ==============================
  const handleRegisterUser = (newUser) => {
    fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newUser)
    })
      .then((response) => response.json())
      .then((data) => {
        alert(data.message || 'Usuario registrado correctamente')
        setShowRegister(false)
      })
      .catch((error) => {
        console.error('Error registrando usuario:', error)
        alert('Error registrando usuario')
      })
  }

  // ==============================
  // LOGIN DE USUARIO
  // Si entra admin/1234, se activa el modo administrador.
  // Si entra un usuario normal, se valida contra MongoDB.
  // ==============================
  const handleLoginUser = (usuario, password) => {
    if (usuario === 'admin' && password === '1234') {
      setLoggedUser({
        nombre: 'Administrador',
        correo: 'admin'
      })
      setIsLoggedIn(true)
      return
    }

    fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        correo: usuario,
        password
      })
    })
      .then((response) => response.json())
      .then((data) => {

  if (data.user) {   // Comprueba si el backend devolvió un usuario válido.

    setLoggedUser(data.user)  //  guarda los datos del usuario en React.
    setIsLoggedIn(true)       //permite entrar al sistema

  } else {

    alert(data.message || 'Usuario o contraseña incorrectos')

  }

})
      .catch((error) => {
        console.error('Error iniciando sesión:', error)
        alert('Error iniciando sesión')
      })
  }

  // ==============================
  // REFRESCAR RESERVAS
  // Vuelve a pedir las reservas al backend después de crear, editar o eliminar.
  // ==============================
  const refreshBookings = () => {
    return fetch('http://localhost:3000/api/bookings')
      .then((response) => response.json())
      .then((bookingsData) => {
        setBookings(bookingsData)
      })
  }

  // ==============================
  // REFRESCAR SERVICIOS
  // Actualiza la lista de servicios desde MongoDB.
  // ==============================
  const refreshServices = () => {
    return fetch('http://localhost:3000/api/services')
      .then((response) => response.json())
      .then((data) => {
        setServicesFromDB(data)
      })
  }

  // ==============================
  // REFRESCAR PROVEEDORES
  // Actualiza la lista de proveedores desde MongoDB.
  // ==============================
  const refreshProviders = () => {
    return fetch('http://localhost:3000/api/providers')
      .then((response) => response.json())
      .then((data) => {
        setProvidersFromDB(data)
      })
  }

  // ==============================
  // CARGA INICIAL
  // Al abrir la aplicación, trae reservas, servicios y proveedores desde MongoDB.
  // ==============================
  useEffect(() => {
    refreshBookings()
  }, [])

  useEffect(() => {
    refreshServices()
  }, [])

  useEffect(() => {
    refreshProviders()
  }, [])

  //Guarda temporalmente la sesión solo en la pestaña actual.//
  useEffect(() => {
  sessionStorage.setItem('isLoggedIn', isLoggedIn)
}, [isLoggedIn])

useEffect(() => {
  sessionStorage.setItem('loggedUser', JSON.stringify(loggedUser))
}, [loggedUser])

  // ==============================
  // PERSISTENCIA DE SESIÓN
  // Guarda si el usuario está logueado y quién es.
  // Así al hacer F5 no se pierde la sesión.
  // ==============================
  //....................//
  // ==============================
  // PANTALLA DE REGISTRO
  // Si el usuario no está logueado y pidió crear cuenta, mostramos Register.
  // ==============================
  if (!isLoggedIn && showRegister) {
    return (
      <Register
        onBackToLogin={() => setShowRegister(false)}
        onRegisterUser={handleRegisterUser}
      />
    )
  }

  // ==============================
  // PANTALLA DE LOGIN
  // Si el usuario no ha iniciado sesión, mostramos Login.
  // ==============================
  if (!isLoggedIn) {
    return (
      <Login
        onLogin={handleLoginUser}
        onShowRegister={() => setShowRegister(true)}
      />
    )
  }

  return (
    <>
      <Navbar
        loggedUser={loggedUser}
        onLogout={() => {
          setIsLoggedIn(false)
          setLoggedUser(null)
          sessionStorage.removeItem('isLoggedIn')
          sessionStorage.removeItem('loggedUser')
          localStorage.removeItem('isLoggedIn')
          localStorage.removeItem('loggedUser')
          localStorage.removeItem('token')
        }}
      />

      <Hero />

      <div className="container mt-5">
        {/* ==============================
            PANEL ADMINISTRADOR
            Solo aparece cuando el usuario es admin.
            Aquí se administran servicios, proveedores y reservas.
        ============================== */}
        {loggedUser?.correo === 'admin' && (
          <>
            {/* ==============================
                ADMINISTRAR SERVICIOS
                Permite crear o actualizar servicios.
            ============================== */}
            <div className="card p-4 mb-4">
              <h3 className="mb-3">Administrar Servicios</h3>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Nombre del servicio"
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
              />

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Descripción del servicio"
                value={serviceDescription}
                onChange={(e) => setServiceDescription(e.target.value)}
              />

              <input
                type="number"
                className="form-control mb-3"
                placeholder="Precio"
                value={servicePrice}
                onChange={(e) => setServicePrice(e.target.value)}
              />

              <button
                className="btn btn-success w-100"
                onClick={() => {
                  if (!serviceName || !serviceDescription || !servicePrice) {
                    alert('Complete nombre, descripción y precio')
                    return
                  }

                  const serviceData = {
                    nombre: serviceName,
                    descripcion: serviceDescription,
                    precio: servicePrice
                  }

                  const endpoint = editServiceId
                    ? `http://localhost:3000/api/services/${editServiceId}`
                    : 'http://localhost:3000/api/services'

                  const method = editServiceId ? 'PUT' : 'POST'

                  fetch(endpoint, {
                    method,
                    headers: {
                      'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(serviceData)
                  })
                    .then(() => refreshServices())
                    .then(() => {
                      setServiceName('')
                      setServiceDescription('')
                      setServicePrice('')
                      setEditServiceId(null)
                      alert(editServiceId ? 'Servicio actualizado correctamente' : 'Servicio creado correctamente')
                    })
                    .catch((error) => {
                      console.error('Error guardando servicio:', error)
                    })
                }}
              >
                {editServiceId ? 'Actualizar Servicio' : 'Crear Servicio'}
              </button>
            </div>

            {/* ==============================
                LISTA DE SERVICIOS
                Muestra servicios y permite editar/eliminar.
            ============================== */}
            <div className="card p-4 mb-4">
              <h3 className="mb-3">Lista de Servicios</h3>

              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {servicesFromDB.map((service) => (
                    <tr key={service._id}>
                      <td>{service.nombre}</td>
                      <td>{service.descripcion}</td>
                      <td>${service.precio}</td>
                      <td>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => {
                            setServiceName(service.nombre)
                            setServiceDescription(service.descripcion)
                            setServicePrice(service.precio)
                            setEditServiceId(service._id)
                          }}
                        >
                          Editar
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => {
                            if (!window.confirm('¿Desea eliminar este servicio?')) {
                              return
                            }

                            fetch(`http://localhost:3000/api/services/${service._id}`, {
                              method: 'DELETE'
                            })
                              .then(() => refreshServices())
                              .then(() => alert('Servicio eliminado correctamente'))
                              .catch((error) => {
                                console.error('Error eliminando servicio:', error)
                              })
                          }}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ==============================
                ADMINISTRAR PROVEEDORES
                Permite crear o actualizar profesionales.
            ============================== */}
            <div className="card p-4 mb-4">
              <h3 className="mb-3">Administrar Proveedores</h3>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Nombre del proveedor"
                value={providerName}
                onChange={(e) => setProviderName(e.target.value)}
              />

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Especialidad"
                value={providerSpecialty}
                onChange={(e) => setProviderSpecialty(e.target.value)}
              />

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Teléfono"
                value={providerPhone}
                onChange={(e) => setProviderPhone(e.target.value)}
              />

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Zona"
                value={providerZone}
                onChange={(e) => setProviderZone(e.target.value)}
              />

              <select
                className="form-control mb-3"
                value={providerServiceId}
                onChange={(e) => setProviderServiceId(e.target.value)}
              >
                <option value="">Seleccione un servicio</option>
                {servicesFromDB.map((service) => (
                  <option key={service._id} value={service._id}>
                    {service.nombre}
                  </option>
                ))}
              </select>

              <button
                className="btn btn-success w-100"
                onClick={() => {
                  if (!providerName || !providerSpecialty || !providerPhone || !providerZone || !providerServiceId) {
                    alert('Complete todos los campos del proveedor')
                    return
                  }

                  const providerData = {
                    nombre: providerName,
                    especialidad: providerSpecialty,
                    telefono: providerPhone,
                    zona: providerZone,
                    serviceId: providerServiceId,
                    disponible: true
                  }

                  const endpoint = editProviderId
                    ? `http://localhost:3000/api/providers/${editProviderId}`
                    : 'http://localhost:3000/api/providers'

                  const method = editProviderId ? 'PUT' : 'POST'

                  fetch(endpoint, {
                    method,
                    headers: {
                      'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(providerData)
                  })
                    .then(() => refreshProviders())
                    .then(() => {
                      setProviderName('')
                      setProviderSpecialty('')
                      setProviderPhone('')
                      setProviderZone('')
                      setProviderServiceId('')
                      setEditProviderId(null)
                      alert(editProviderId ? 'Proveedor actualizado correctamente' : 'Proveedor creado correctamente')
                    })
                    .catch((error) => {
                      console.error('Error guardando proveedor:', error)
                    })
                }}
              >
                {editProviderId ? 'Actualizar Proveedor' : 'Crear Proveedor'}
              </button>
            </div>

            {/* ==============================
                LISTA DE PROVEEDORES
                Muestra proveedores y permite editar/eliminar.
            ============================== */}
            <div className="card p-4 mb-4">
              <h3 className="mb-3">Lista de Proveedores</h3>

              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Especialidad</th>
                    <th>Teléfono</th>
                    <th>Zona</th>
                    <th>Servicio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {providersFromDB.map((provider) => (
                    <tr key={provider._id}>
                      <td>{provider.nombre}</td>
                      <td>{provider.especialidad}</td>
                      <td>{provider.telefono}</td>
                      <td>{provider.zona}</td>
                      <td>
                        {
                          servicesFromDB.find((service) => service._id === provider.serviceId)?.nombre ||
                          'Servicio no encontrado'
                        }
                      </td>
                      <td>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => {
                            setProviderName(provider.nombre)
                            setProviderSpecialty(provider.especialidad)
                            setProviderPhone(provider.telefono)
                            setProviderZone(provider.zona)
                            setProviderServiceId(provider.serviceId)
                            setEditProviderId(provider._id)
                          }}
                        >
                          Editar
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => {
                            if (!window.confirm('¿Desea eliminar este proveedor?')) {
                              return
                            }

                            fetch(`http://localhost:3000/api/providers/${provider._id}`, {
                              method: 'DELETE'
                            })
                              .then(() => refreshProviders())
                              .then(() => alert('Proveedor eliminado correctamente'))
                              .catch((error) => {
                                console.error('Error eliminando proveedor:', error)
                              })
                          }}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ==============================
                LISTA DE RESERVAS
                Solo el admin puede ver, editar y eliminar reservas.
            ============================== */}
            {bookings.length > 0 && (
              <div className="card p-4 mb-4">
                <h3 className="mb-2">📋 Reservas realizadas</h3>

                <p className="text-primary fw-bold">
                  📊 Total de reservas: {bookings.length}
                </p>

                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Cliente</th>
                      <th>Teléfono</th>
                      <th>Servicio</th>
                      <th>Proveedor</th>
                      <th>Fecha</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking._id}>
                        <td>{booking.clienteNombre}</td>
                        <td>{booking.clienteTelefono}</td>
                        <td>{booking.servicio}</td>
                        <td>{booking.profesional}</td>
                        <td>{booking.fecha}</td>
                        <td>
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() => {
                              const serviceFound = servicesFromDB.find(
                                (service) => service._id === booking.serviceId
                              )

                              const providerFound = providersFromDB.find(
                                (provider) => provider._id === booking.providerId
                              )

                              setClientName(booking.clienteNombre || '')
                              setPhone(booking.clienteTelefono || '')
                              setDate(booking.fecha || '')
                              setTime(booking.hora || '')
                              setAddress(booking.direccion || '')
                              setProblemDescription(booking.descripcionProblema || '')
                              setSelectedService(serviceFound || null)
                              setSelectedProvider(providerFound || '')
                              setEditingBookingId(booking._id)

                             setTimeout(() => {
                                document.querySelector('.booking-form')?.scrollIntoView({
                                behavior: 'smooth',
                                block: 'center'
                               })
                              }, 100)
                            }}
                          >
                            Editar
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => {
                              if (!window.confirm('¿Seguro que deseas eliminar esta reserva?')) {
                                return
                              }

                              fetch(`http://localhost:3000/api/bookings/${booking._id}`, {
                                method: 'DELETE'
                              })
                                .then(() => refreshBookings())
                                .then(() => alert('Reserva eliminada correctamente'))
                                .catch((error) => {
                                  console.error('Error eliminando reserva:', error)
                                })
                            }}
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* ==============================
            VISTA NORMAL DEL CLIENTE
            El cliente ve servicios, proveedores y puede hacer una reserva.
        ============================== */}
        <h4 className="text-center text-primary mb-4">
          Nuestros Servicios:
          {selectedService ? ` ${selectedService.nombre}` : ''}
        </h4>

        {selectedService && (
          <div className="alert alert-success">
            Has seleccionado el servicio de
            <strong> {selectedService.nombre}</strong>
          </div>
        )}

        {selectedService && (
          <div className="card p-4 mb-4">
            <h3>Proveedores disponibles</h3>

            <div className="providers-grid">
              {providersFromDB
                .filter((provider) => provider.serviceId === selectedService._id)
                .map((provider) => (
                  <ProviderCard
                    key={provider._id}
                    name={provider.nombre}
                    specialty={provider.especialidad}
                    rating="4.8"
                    onReserve={() => setSelectedProvider(provider)}
                  />
                ))}
            </div>
          </div>
        )}

        {/* ==============================
            FORMULARIO DE RESERVA
            Crea una nueva reserva o actualiza una existente.
            Usa POST si es nueva y PUT si se está editando.
        ============================== */}
        {selectedProvider && (
          <div className="card p-4 mb-4 booking-form">
  <h3 className="mb-3">
    Reserva con {selectedProvider.nombre}
            </h3>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Nombre del cliente"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Teléfono"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <input
              type="date"
              className="form-control mb-3"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <input
              type="time"
              className="form-control mb-3"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Dirección"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />

            <textarea
              className="form-control mb-3"
              placeholder="Descripción del problema"
              value={problemDescription}
              onChange={(e) => setProblemDescription(e.target.value)}
            ></textarea>

            <button
              className="btn btn-primary w-100"
              onClick={() => {
                if (!clientName || !phone || !date || !time || !address) {
                  alert('Por favor complete nombre, teléfono, fecha, hora y dirección')
                  return
                }

                if (!selectedService?._id || !selectedProvider?._id) {
                  alert('Debe seleccionar servicio y proveedor')
                  return
                }

                const bookingData = {
                  clienteNombre: clientName,
                  clienteTelefono: phone,
                  serviceId: selectedService._id,
                  providerId: selectedProvider._id,
                  fecha: date,
                  hora: time,
                  direccion: address,
                  descripcionProblema: problemDescription
                }

                const endpoint = editingBookingId
                  ? `http://localhost:3000/api/bookings/${editingBookingId}`
                  : 'http://localhost:3000/api/bookings'

                const method = editingBookingId ? 'PUT' : 'POST'

                fetch(endpoint, {
                  method,
                  headers: {
                    'Content-Type': 'application/json'
                  },
                  body: JSON.stringify(bookingData)
                })
                  .then(async (response) => {
                    const data = await response.json()

                    if (!response.ok) {
                      throw new Error(data.message || 'No se pudo guardar la reserva')
                    }

                    return data
                  })
                  .then(() => refreshBookings())
                  .then(() => {
                    alert(editingBookingId ? 'Reserva actualizada correctamente' : 'Reserva guardada correctamente')

                    setClientName('')
                    setPhone('')
                    setDate('')
                    setTime('')
                    setAddress('')
                    setProblemDescription('')
                    setSelectedProvider('')
                    setEditingBookingId(null)
                  })
                  .catch((error) => {
                    console.error('Error guardando reserva:', error)
                    alert(error.message || 'Error guardando reserva')
                  })
              }}
            >
              {editingBookingId ? 'Actualizar Reserva' : 'Confirmar Reserva'}
            </button>
          </div>
        )}

        {/* ==============================
            TARJETAS DE SERVICIOS
            Todos los usuarios ven los servicios disponibles.
        ============================== */}
        <div className="services-grid">
          {servicesFromDB.map((service) => (
            <ServiceCard
              key={service._id}
              icon="🛠️"
              title={service.nombre}
              description={service.descripcion}
              onSelect={() => setSelectedService(service)}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default App