import type { Category } from "../category/entity.js";

export interface Post {
	id: number;
	title: string;
	content: string;
	author: string | null;
	userId: number | null;
	categoryId: number | null;
}

export type PostWithCategory = Post & { category: Category | null };
