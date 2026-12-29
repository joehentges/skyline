import { eq } from "drizzle-orm";
import { database } from "@/db";
import type { User } from "@/db/schemas";
import { usersTable } from "@/db/schemas";

export function getUserFromDatabase(userId: User["id"]) {
  return database.query.usersTable.findFirst({
    where: eq(usersTable.id, userId),
    columns: {
      id: true,
      dateCreated: true,
      dateUpdated: true,
      email: true,
      emailVerified: true,
      firstName: true,
      lastName: true,
      avatar: true,
    },
    with: {
      subscription: {
        columns: {
          id: true,
          dateCreated: true,
          dateUpdated: true,
          customerId: true,
          subscriptionId: true,
          status: true,
          currentPeriodEnd: true,
          cancelAtPeriodEnd: true,
          paymentMethodBrand: true,
          paymentMethodLast4: true,
        },
      },
    },
  });
}
