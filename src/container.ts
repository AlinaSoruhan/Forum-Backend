import type { Config } from "./config";
import { createPasswordHasher } from "./lib/password";
import { createTokenService } from "./lib/token";
import { createDb } from "./prisma/db";
import { createCategoryRepository } from "./repositories/category";
import { createPostRepository } from "./repositories/post";
import { createRefreshSessionRepository } from "./repositories/refresh-session";
import { createAuthRepository } from "./repositories/user";
import { createCategoryService } from "./services/category/category";
import { createPostService } from "./services/posts/post";
import { createAuthService } from "./services/user/user";
import { createCategoryHandlers } from "./transport/handlers/category/category";
import { createPostHandler } from "./transport/handlers/posts/posts";
import { createAuthHandler } from "./transport/handlers/user/user";
import { createRequireAuth } from "./transport/middlewares/require-auth";
import { createAuthRouter } from "./transport/routers/auth";
import { createCategoryRouter } from "./transport/routers/category";
import { createPostRouter } from "./transport/routers/post";


export function createContainer(config: Config) {
	const db = createDb(config.databaseUrl);
	const users = createAuthRepository(db);
	const sessions = createRefreshSessionRepository(db);
	const passwords = createPasswordHasher(config.passwordPepper);
	const tokens = createTokenService(config.jwt);
	const auth = createAuthService({ users, sessions, passwords, tokens });
	const requireAuth = createRequireAuth(tokens);

	const postRouter = createPostRouter(
		createPostHandler(createPostService(createPostRepository(db))),
	);
	const categoryRouter = createCategoryRouter(
		createCategoryHandlers(createCategoryService(createCategoryRepository(db))),
	);
	const authRouter = createAuthRouter(createAuthHandler(auth), requireAuth);

	return {
		routers: {
			postRouter,
			categoryRouter,
			authRouter,
		},
	};
}
