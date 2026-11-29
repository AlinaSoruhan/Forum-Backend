import type { Post, PostWithCategory } from "./entity.js";

export interface CreatePostInput {
	title: string;
	content: string;
	author?: string;
	userId?: number;
	categoryId?: number;
}

export interface PostFilter {
	take?: number;
	categoryId?: number;
	categoryName?: string;
}

export interface PostRepository {
	getAllPosts: (filter: PostFilter) => Promise<PostWithCategory[]>;
	createPost: (post: CreatePostInput) => Promise<Post>;
	findPostById: (id: number) => Promise<PostWithCategory | null>;
	findPostByTitle: (title: string) => Promise<PostWithCategory | null>;
}
