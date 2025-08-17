import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserRepository } from "../repositories/userRepository.js";

const userRepo = new UserRepository();
const JWT_SECRET = process.env.JWT_SECRET;
const SALT_ROUNDS = 10;

export class AuthService {
  async signup({ name, email, password }) {

    const existing = await userRepo.findByEmail(email);

    if (existing) throw new Error("User already exists");

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await userRepo.create({ name, email, password: hashed });
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });

    return { user: { id: user.id, name: user.name, email: user.email }, token };
  }

  async login({ email, password }) {

    const user = await userRepo.findByEmail(email);

    if (!user) throw new Error("Invalid credentials");

    const match = await bcrypt.compare(password, user.password);

    if (!match) throw new Error("Invalid credentials");

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
    
    return { user: { id: user.id, name: user.name, email: user.email }, token };
  }
}
