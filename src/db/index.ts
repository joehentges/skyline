import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import { env } from "@/env";

import {
  sessionsRelations,
  sessionsTable,
  subscriptionStatuses,
  tokensTable,
  tokenTypes,
  userSubscriptionsRelations,
  userSubscriptionsTable,
  usersRelations,
  usersTable,
} from "./schemas";

const schema = {
  sessionsRelations,
  sessionsTable,
  subscriptionStatuses,
  tokenTypes,
  tokensTable,
  userSubscriptionsRelations,
  userSubscriptionsTable,
  usersRelations,
  usersTable,
};

type GlobalWithDatabase = typeof globalThis & {
  database?: PostgresJsDatabase<typeof schema>;
};

const globalForDb = globalThis as GlobalWithDatabase;

let database: PostgresJsDatabase<typeof schema>;
let pg: ReturnType<typeof postgres>;

if (env.NODE_ENV === "production") {
  pg = postgres(env.DATABASE_URL);
  database = drizzle(pg, { schema });
} else {
  if (!globalForDb.database) {
    pg = postgres(env.DATABASE_URL);
    globalForDb.database = drizzle(pg, { schema });
  }
  ({ database } = globalForDb as Required<GlobalWithDatabase>);
}

export { database, pg };
