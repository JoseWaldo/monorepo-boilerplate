export const LOG_LEVEL_PRODUCTION = "info";

export const LOG_LEVEL_DEVELOPMENT = "debug";

export const PRETTY_PRINT_TARGET = "pino-pretty";

export const PRETTY_PRINT_OPTIONS = {
  colorize: true,
  translateTime: "HH:MM:ss",
  ignore: "pid,hostname",
} as const;
