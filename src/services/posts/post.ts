import type { PostRepository } from "../../domain/post/repository.js";
import type { PostService } from "./posts.types.js";

export function createPostService(
	repository: PostRepository,
): PostService {
	return {
		async getPosts(categoryName, take) {
			return repository.getAllPosts({ categoryName, take });
		},

		async getPost(id) {
			const post = await repository.findPostById(id);
			return post ?? undefined;
		},

		async createPost(data) {
			const { title, content, author, userId, categoryId } = data;

			if (
				typeof title !== "string" ||
				!title.trim() ||
				typeof content !== "string" ||
				!content.trim() ||
				(author !== undefined && (typeof author !== "string" || !author.trim())) ||
				(userId !== undefined && (typeof userId !== "number" || userId <= 0)) ||
				(categoryId !== undefined && (typeof categoryId !== "number" || categoryId <= 0))
			) {
				throw new Error("INVALID_POST_DATA");
			}

			const post = {
				title: title.trim(),
				content: content.trim(),
				...(author !== undefined && { author: author.trim() }),
				...(userId !== undefined && { userId }),
				...(categoryId !== undefined && { categoryId }),
			};

			return await repository.createPost(post);
		},
	};
}
