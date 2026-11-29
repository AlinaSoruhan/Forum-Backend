import type { CategoryResponse } from "../category/responses.js";

export interface PostResponse {
	id: number;
	title: string;
	content: string;
	author: string | null;
	userId: number | null;
	categoryId: number | null;
	category?: {
		id: number;
		name: string;
	} | null;
}
