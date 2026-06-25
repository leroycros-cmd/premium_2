require('dotenv').config();

const app = require('./app');
const { connectToMongoDB } = require('./config/database');

// Validación de variables de entorno críticas
const requiredEnvVars = ['MONGO_URI', 'MONGO_DB_NAME'];
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.error(`❌ Variables de entorno faltantes: ${missingEnvVars.join(', ')}`);
  console.error('Por favor, configura las siguientes variables en .env:');
  requiredEnvVars.forEach(envVar => {
    console.error(`  - ${envVar}`);
  });
  process.exit(1);
}

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    console.log('🔄 Conectando a MongoDB...');
    await connectToMongoDB();

    app.listen(PORT, () => {
      console.log(`✅ Servidor escuchando en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar servidor:', error.message);
    process.exit(1);
  }
}

startServer();