/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 */

'use strict';

const mongoose = require('mongoose');

const clientOptions = {
  serverApi: {
    version: '1',
    strict: true,
    deprecationErrors: true
  },
  dbName: 'inktale',
  serverSelectionTimeoutMS: 4000,
  connectTimeoutMS: 4000
};

let connectionPromise = null;

/**
 * Returns true if Mongoose currently holds an active database connection.
 * @returns {boolean}
 */
const isDBConnected = () => mongoose.connection.readyState === 1;

/**
 * Connects to MongoDB with serverless-friendly connection caching.
 * Resolves to true when connected, or false when MONGO_CONNECTION_URI is missing or unreachable.
 *
 * @param {string} connectionURI - The MongoDB connection string.
 * @returns {Promise<boolean>}
 */
const connectDB = async (connectionURI) => {
  if (!connectionURI) {
    return false;
  }

  if (isDBConnected()) {
    return true;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(connectionURI, clientOptions)
      .then(() => {
        console.log('Connected to MongoDB');
        return true;
      })
      .catch((error) => {
        console.warn('MongoDB unavailable, running in demo mode:', error.message);
        connectionPromise = null;
        return false;
      });
  }

  return connectionPromise;
};

/**
 * Disconnects from the MongoDB database.
 * @returns {Promise<void>}
 */
const disconnectDB = async () => {
  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      connectionPromise = null;
      console.log('Disconnected from MongoDB');
    }
  } catch (error) {
    console.error('Error disconnecting from MongoDB:', error.message);
  }
};

module.exports = {
  connectDB,
  disconnectDB,
  isDBConnected
};
