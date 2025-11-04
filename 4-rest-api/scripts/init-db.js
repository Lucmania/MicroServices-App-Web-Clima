
/**
 * Script para inicializar la base de datos
 * Este script crea las tablas y un usuario de prueba
 */

require('dotenv').config();
const { sequelize } = require('../config/database');
const Temperature = require('../models/Temperature');
const User = require('../models/User');

async function initDatabase() {
  try {
    console.log('🔌 Conectando a PostgreSQL...');
    await sequelize.authenticate();
    console.log('✅ Conectado a PostgreSQL');
    
    console.log('🔄 Creando tablas...');
    await sequelize.sync({ force: false }); // force: false no borra tablas existentes
    console.log('✅ Tablas creadas/verificadas');
    
    // Crear usuario de prueba si no existe
    const existingUser = await User.findOne({ where: { email: 'admin@temperaturas.com' } });
    
    if (!existingUser) {
      console.log('👤 Creando usuario de prueba...');
      const user = await User.create({
        username: 'admin',
        email: 'admin@temperaturas.com',
        password: 'admin123'
      });
      console.log('✅ Usuario de prueba creado:');
      console.log(`   Email: admin@temperaturas.com`);
      console.log(`   Password: admin123`);
    } else {
      console.log('ℹ️  Usuario de prueba ya existe');
    }
    
    console.log('\n✅ Base de datos inicializada correctamente');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Error inicializando base de datos:', error);
    process.exit(1);
  }
}

initDatabase();
