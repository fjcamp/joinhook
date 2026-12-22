/**
 * Passenger entrypoint example for a cPanel Node.js application.
 * Deploy this file at the application root beside the apps/ directory.
 * The API build must be compiled as CommonJS before Passenger is restarted.
 */
require('./apps/api/dist/main.js');
