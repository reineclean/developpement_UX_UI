import { config } from '../config.js';

export class Logger {
  static displayBanner() {
    console.log("==========================================");
    console.log(`   ${config.appName} v${config.version} (${config.environment})`);
    console.log("==========================================");
  }

  static info(message) {
    const time = new Date().toLocaleTimeString();
    console.log(`[${time}] [INFO] ${message}`);
  }

  static error(message) {
    const time = new Date().toLocaleTimeString();
    console.error(`[${time}] [ERROR] ${message}`);
  }
}