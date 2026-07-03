import "dotenv/config"

import { db } from "./drizzle/db";
import { UserPreferences, UserTable } from "./drizzle/schema";
import { asc, count, eq, gt, sql } from "drizzle-orm";

async function main() {
	await db.delete(UserTable).where(eq(UserTable.age, 30))
}

// async function main() {
// 	await db
// 		.update(UserTable).set({
// 			age: 30
// 		}).where(eq(UserTable.age, 25));
// }

// async function main() {
// 	const user = await db.select({
// 		age: UserTable.age, 
// 		count: count(UserTable.age)
// 	}).from(UserTable)
// 	  .groupBy(UserTable.age)
// 	  .having(columns => gt(columns.count, 0));
// 	// const user = await db.select({ id: UserTable.id, age: UserTable.age }).from(UserTable).where(eq(UserTable.age, 25)).leftJoin(UserPreferences, eq(UserPreferences.userId, UserTable.id))
// 	console.log(user);
// }

// async function main() {
// 	// await db.insert(UserPreferences).values({
// 	// 	emailUpdates: true,
// 	// 	userId: 'd47941db-9e5b-4762-a8ed-49ec7c0d8292'
// 	// })
// 	const user = await db.query.UserTable.findMany({
// 		columns: { id: true, email: true, name: true },
// 		with: {
// 			posts: { with: { PostCategories: true } }
// 		},
// 		// orderBy: asc(UserTable.name),
// 		// orderBy: (table, funcs) => funcs.asc(table.age),
// 		// orderBy: (table, { asc }) => asc(table.age)
// 		where: (table, funcs) => funcs.eq(table.age, 29)
// 		// offset: 1,
// 		// limit: 1,
// 		// extras: { lowerCaseName: sql<string>`lower(${UserTable.name})`.as("lowerCaseName") }
// 	});

// 	console.log(user)
// }

// async function main() {
// 	await db.delete(UserTable);
// 	const user = await db.insert(UserTable).values({
// 		name: "Jamez",
// 		age: 25,
// 		email: "test@test.com",
// 	}).returning({
// 		id: UserTable.id
// 	}).onConflictDoUpdate({
// 		target: UserTable.email,
// 		set: { name: "Updated Name" }
// 	});
// 	console.log(user);
// }

await main()