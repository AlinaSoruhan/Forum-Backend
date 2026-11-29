import { Router } from "express";
import type { PostHandler } from "../handlers/posts/posts.types.js";
import { validate } from "../middlewares/validate.js";
import { createPostSchema, postFilterQuerySchema } from "../dto/post/requests.js";
import { IdParamsSchema } from "../dto/common.js";

export function createPostRouter(handler: PostHandler) {
	const postRouter = Router();

	postRouter.get(
		"/",
		validate({ query: postFilterQuerySchema }),
		handler.getAllPosts,
	);
	postRouter.get(
		"/:id",
		validate({ params: IdParamsSchema }),
		handler.getPostById,
	);
	postRouter.post(
		"/",
		validate({ body: createPostSchema }),
		handler.createPost,
	);

	return postRouter;
}
