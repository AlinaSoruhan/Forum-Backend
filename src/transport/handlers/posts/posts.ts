import type { Post } from "../../../domain/post/entity.js";
import type { PostService } from "../../../services/posts/posts.types.js";
import type { PostHandler } from "./posts.types.js";

export function createPostHandler(service: PostService): PostHandler {
	return {
		async getAllPosts(req, res) {
			const { take, categoryName } = req.query;

			const takeNum: number | undefined =
				take !== undefined ? Number(take) : undefined;
			const categoryNameStr: string | undefined =
				typeof categoryName === "string" ? categoryName : undefined;

			const posts = await service.getPosts(categoryNameStr, takeNum);

			res.status(200).json(posts);
		},

		async getPostById(req, res) {
			const postId = Number(req.params.id);

			const post = await service.getPost(postId);

			if (!post) {
				res.status(404).json({
					message: "Post not found",
				});
				return;
			}

			res.status(200).json(post);
		},

		async createPost(req, res) {
			try {
				const { title, content, author, userId, categoryId } = req.body;
				const createdPost: Post | null = await service.createPost({
					title,
					content,
					author,
					userId,
					categoryId,
				});

				if (!createdPost) {
					res.status(409).json({
						message: "Post already exists",
					});
					return;
				}

				res.status(201).json(createdPost);
			} catch (error) {
				console.log(error);
				if (error instanceof Error) {
					if (error.message === "POST_ALREADY_EXISTS") {
						res.status(409).json({
							message: "Post already exists",
						});
						return;
					}
					if (error.message === "CATEGORY_NOT_FOUND") {
						res.status(404).json({
							message: "Category not found",
						});
						return;
					}
				}
				res.status(500).json({
					message: "Internal server error",
				});
			}
		},
	};
}
