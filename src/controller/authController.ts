import { Request, Response, NextFunction} from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { prisma } from "../prisma.js";

// Udvid Express Request med brugerens id
declare global {
  namespace Express {
    interface Request {
      user?: { id: number };
    }
  }
}

interface JwtPayload {
  exp: number;
  data: {
    id: number;
  };
}

export class AuthController {

  generateToken = (user: { id: number }) => {
    const secret = process.env.JWT_ACCESS_SECRET;

    if (!secret) {
      throw new Error("JWT_ACCESS_SECRET mangler");
    }

    return jwt.sign(
      { data: { id: user.id } },
      secret,
      { expiresIn: 900, algorithm: "HS256" }
    );
  };


  authenticate = async (req: Request, res: Response) => {

    try {
      // Hent email og password fra request
      const { email, password } = req.body ?? {};

      if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({ message: "email og kodeord er påkrævet" });
      }

      // Find brugeren ud fra email
      const user = await prisma.user.findUnique({
        where: { email }
      });

      // Returnér fejl hvis brugeren ikke findes
      if (!user) {
        return res.status(401).json({ message: "forkert email eller kodeord" });
      }

      // Kontrollér password med bcrypt
      const isValid = await bcrypt.compare(password, user.password);

      if (!isValid) {
        return res.status(401).json({ message: "forkert email eller kodeord" });
      }

      // Kontrollér om brugeren er aktiv
      if (!user.isActive) {
        return res.status(403).json({ message: "bruger er ikke aktiv" });
      }

      const accessToken = this.generateToken(user);

      // Refresh-token er bonus og er slået fra.
      // const refreshToken = this.generateToken(user, "refresh");
      // const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
      // await prisma.user.update({
      //   where: { id: user.id },
      //   data: { refreshToken: hashedRefreshToken }
      // });

      return res.json({ accessToken });

    } catch (error) {
      console.error(`Authentication failed while `, error);
      return res.status(500).json({ message: "intern server fejl" });
    }
  };
  authorize = (req: Request, res: Response, next: NextFunction) => {
    // Hent Authorization-headeren
    const authorization = req.headers.authorization;

    // Kontrollér Bearer-formatet
    if (!authorization?.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Access token required" });
    }

    // Fjern Bearer fra headeren
    const token = authorization.slice(7);

    const secret = process.env.JWT_ACCESS_SECRET;

    if (!secret) {
      return res.status(500).json({ message: "JWT secret is missing" });
    }

    try {
      // Kontrollér tokenens signatur og udløbstid
      const decoded = jwt.verify(token, secret, {
        algorithms: ["HS256"]
      });

      // Kontrollér at payload indeholder et bruger-id
      if (typeof decoded === "string" ||
        typeof decoded.data !== "object" ||
        decoded.data === null ||
        !Number.isInteger(decoded.data.id)) {
        return res.status(401).json({ message: "Invalid token" });
      }

      // Gem brugerens id på requestet
      req.user = { id: decoded.data.id };

      // Send requestet videre
      next();

    } catch (error) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  };
    requireAdmin = async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Login required" });
    }

    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user.id },
        select: { role: true }
      });

      if (!user || user.role !== "ADMIN") {
        return res.status(403).json({ message: "Admin access required" });
      }

      next();
    } catch (error) {
      console.error("Admin check failed:", error);
      return res.status(500).json({ message: "Could not check user role" });
    }
  };
}

export const authController = new AuthController();