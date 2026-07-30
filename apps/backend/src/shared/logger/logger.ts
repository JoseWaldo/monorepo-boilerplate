import pino from "pino";

import { env } from "@/config/env";
import {
  LOG_LEVEL_PRODUCTION,
  LOG_LEVEL_DEVELOPMENT,
  PRETTY_PRINT_TARGET,
  PRETTY_PRINT_OPTIONS,
} from "@/shared/constants/logger.constants";

export const logger = pino({
  level: env.NODE_ENV === "production" ? LOG_LEVEL_PRODUCTION : LOG_LEVEL_DEVELOPMENT,
  ...(env.NODE_ENV !== "production" && {
    transport: {
      target: PRETTY_PRINT_TARGET,
      options: PRETTY_PRINT_OPTIONS,
    },
  }),
});
