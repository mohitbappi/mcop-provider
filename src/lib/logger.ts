const DEFAULT_LOGGER_NAME = 'default';
let LOGGED_IN_USER_EMAIL = 'ANONYMOUS';
try {
  LOGGED_IN_USER_EMAIL = localStorage.getItem('email') || 'ANONYMOUS';
} catch (e) {
  //
}
const LOGGER_MODE = process.env.NODE_ENV !== 'production' ? 'local' : 'remote';

class ConsoleLogger {
  log = (message: any) => console.log(message);

  warn = (message: any) => console.warn(message);

  error = (message: any) => console.error(message);
}

class RemoteLogger {
  // Ignore normal logging in case of simple logs
  log = () => {};

  warn = (message: any) => {
    // Bugsnag.notify(new Error(message));
  };

  error = (message: any) => {
    // Bugsnag.notify(new Error(message));
  };
}

const LOGGERS_MAP = {
  local: new ConsoleLogger(),
  remote: new RemoteLogger(),
};

export default class Logger {
  name: string;
  logger: ConsoleLogger | RemoteLogger;

  constructor(name: string) {
    this.name = name;
    this.logger = LOGGERS_MAP[LOGGER_MODE] || new ConsoleLogger();
  }

  static createLogger(name: string) {
    return new Logger(name || DEFAULT_LOGGER_NAME);
  }

  log = (...message: any[]) => {
    const logMessage = this.formatLogMessage('DEBUG', message);
    this.logger.log(logMessage);
  };

  warn = (...message: any[]) => {
    const logMessage = this.formatLogMessage('WARNING', message);
    this.logger.warn(logMessage);
  };

  error = (...message: any[]) => {
    const logMessage = this.formatLogMessage('ERROR', message);
    this.logger.error(logMessage);
  };

  formatLogMessage = (type: string, message: any[]) => {
    const timestamp = new Date().toISOString();
    return `${this.name}: ${type}: ${timestamp}: ${LOGGED_IN_USER_EMAIL}: ${JSON.stringify(message)}`;
  };
}
