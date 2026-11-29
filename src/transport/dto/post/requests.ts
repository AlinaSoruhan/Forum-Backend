import z from "zod";

export const createPostSchema = z.object({
	title: z.string().trim().min(3).max(200),
	content: z.string().trim().min(10).max(10000),
	author: z.string().trim().min(2).max(100).optional(),
	userId: z.number().positive().int().optional(),
	categoryId: z.number().positive().int().optional(),
});

export type CreatePostRequest = z.infer<typeof createPostSchema>;

export const postFilterQuerySchema = z.object({
	take: z.coerce.number().min(1).positive().int().max(100).optional(),
	categoryId: z.coerce.number().positive().int().optional(),
	categoryName: z.string().trim().min(1).max(100).optional(),
});

export type PostFilterQuery = z.infer<typeof postFilterQuerySchema>;
