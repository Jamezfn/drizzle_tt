import { relations } from "drizzle-orm";
import { boolean, integer, pgEnum, pgTable, primaryKey, real, timestamp, unique, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

export const UserRole = pgEnum("userRole", ["ADMIN", "BASIC"])

export const UserTable = pgTable("user", {
	id: uuid("id").primaryKey().defaultRandom(),
	name: varchar("name", { length: 255 }).notNull(),
	age: integer("age").notNull(),
	email: varchar("email", { length: 255 }).notNull(),
	role: UserRole("userRole").default("BASIC").notNull()
}, table => {
	return [
		uniqueIndex("emailIndex").on(table.email),
		unique("uniqueNameAndAge").on(table.name, table.age)
	];
});

export const UserPreferences = pgTable("userPreferences", {
	id: uuid("id").primaryKey().defaultRandom(),
	emailUpdates: boolean("emailUpdates").notNull().default(false),
	userId: uuid("userId").references(() => UserTable.id, { onDelete: "cascade" }).notNull(),
});

export  const PostTable = pgTable("post", {
	id: uuid("id").primaryKey().defaultRandom(),
	title: varchar("title", { length: 255 }).notNull(),
	everageRating: real("averageRating").notNull().default(0),
	createdAt: timestamp("createAt").defaultNow().notNull(),
	updatedAt: timestamp("updatedAt").defaultNow().notNull(),
	authorId: uuid("authorId").references(() => UserTable.id).notNull()
});

export const CategoryTable = pgTable("category", {
	id: uuid("id").primaryKey().defaultRandom(),
	name: varchar("name", { length: 255 }).notNull(),
});

export const PostCategoryTable = pgTable("postCategory", {
	postId: uuid("postId").references(() => PostTable.id).notNull(),
	categoryId: uuid("categoryId").references(() => CategoryTable.id).notNull()
}, table => {
	return [
		primaryKey({ columns: [table.postId, table.categoryId] })
	];
})

// RELATIONS

export const UserTableRelations = relations(UserTable, ({ one, many }) => {
	return {
		preferences: one(UserPreferences),
		posts: many(PostTable)
	};
});

export const UserPreferencesTableRelations = relations(UserPreferences, ({ one }) => {
	return {
		user: one(UserTable, {
			fields: [UserPreferences.userId],
			references: [UserTable.id]
		})
	}
});

export const PostTableRelationship = relations(PostTable, ({ one, many }) => {
	return {
		author: one(UserTable, {
			fields: [PostTable.authorId],
			references: [UserTable.id]
		}),
		PostCategories: many(PostCategoryTable)
	}
});

export const CategoryTableRelationships = relations(CategoryTable, ({ many }) => {
	return {
		PostCategories: many(PostCategoryTable),
	};
})

export const PostCategoryTableRelations = relations(PostCategoryTable, ({ one }) => {
	return {
		post: one(PostTable, {
			fields: [PostCategoryTable.postId],
			references: [PostTable.id]
		}),
		category: one(CategoryTable, {
			fields: [PostCategoryTable.categoryId],
			references: [CategoryTable.id]
		}),
	}
})