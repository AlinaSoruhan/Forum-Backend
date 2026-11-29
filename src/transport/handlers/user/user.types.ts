import type { Request, Response } from "express";
import type { LoginRequest, RegisterRequest } from "../../dto/auth/requests";

export interface UserHandler {
	register: (req: Request<{}, {}, RegisterRequest>, res: Response) => Promise<void>;
	login: (req: Request<{}, {}, LoginRequest>, res: Response) => Promise<void>;
	refresh: (req: Request, res: Response) => Promise<void>;
	me: (req: Request, res: Response) => Promise<void>;
	logout: (req: Request, res: Response) => Promise<void>;
}
