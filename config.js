'use strict';

require('dotenv').config();

module.exports = {

  // ─────────────────────────────────────────
  // 👤 OWNER
  // ─────────────────────────────────────────
  owner: [
    '5493884332061',
    '42696337031354'
  ],

  // ─────────────────────────────────────────
  // 🤖 BOT INFO
  // ─────────────────────────────────────────
  botName    : process.env.BOT_NAME    || 'BrunnoBot',
  botVersion : process.env.BOT_VERSION || '1.0.0',
  footer     : process.env.BOT_FOOTER  || 'BrunnoBot',

  // ─────────────────────────────────────────
  // ⚙️ PREFIJO (🔥 AQUÍ CONTROLAS TODO)
  // ─────────────────────────────────────────
  prefix: '.',

  // ─────────────────────────────────────────
  // 💾 BASE DE DATOS
  // ─────────────────────────────────────────
  mongoUri: process.env.MONGO_URI || '',
  dbPath  : './lib/database.json',

  // ─────────────────────────────────────────
  // 🔌 CONEXIÓN
  // ─────────────────────────────────────────
  sessionPath   : './session',
  readMessages  : true,
  autoReconnect : true,
  reconnectDelay: 3000,

  // ─────────────────────────────────────────
  // ⚡ OPCIONES EXTRA
  // ─────────────────────────────────────────
  debug: true,
  antiSpam: true,
  maxMessagesPerMinute: 20
};
