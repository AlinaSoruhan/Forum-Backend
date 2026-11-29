import { isStructuredError } from "@prisma/orm-postgres/utils";
import type {
	CreatePostInput,
	PostRepository,
} from "../domain/post/repository.js";
import type { Database } from "../prisma/db.js";

export function createPostRepository(database: Database): PostRepository {
	return {
		async getAllPosts({ take, categoryId, categoryName }) {
			const query = database.orm.public.Post.where({
				...(categoryId !== undefined && { categoryId }),
				...(categoryName !== undefined && {
					category: { name: categoryName },
				}),
			})
				.include("category")
				.orderBy((post) => post.id.asc());

			if (!take) {
				return await query.all();
			}
			return await query.limit(take).all();
		},

		async createPost(post: CreatePostInput) {
			try {
				const { categoryId, ...fields } = post;
				return await database.orm.public.Post.create({
					...fields,
					...(categoryId !== undefined && {
						categoryId,
						category: (category) => category.connect({ id: categoryId }),
					}),
				});
			} catch (error) {
				if (error instanceof Error && "sqlState" in error) {
					if (error.sqlState === "23505") {
						throw new Error("POST_ALREADY_EXISTS");
					}
					if (
						isStructuredError(error) &&
						error.code === "ORM.RELATION_ROW_MISSING"
					) {
						throw new Error("CATEGORY_NOT_FOUND");
					}
				}
				throw error;
			}
		},

		async findPostById(id) {
			return await database.orm.public.Post.where({ id })
				.include("category")
				.first();
		},

		async findPostByTitle(title) {
			return await database.orm.public.Post.where({ title })
				.include("category")
				.first();
		},
	};
}
