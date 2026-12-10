import bcrypt from "bcrypt";
import { prisma } from "../prisma.js";
class UserController {
    constructor() {
        this.createRecord = async (req, res) => {
            const { firstname, lastname, email, password } = req.body;
            try {
                const hashedpassword = await bcrypt.hash(password, 10);
                const user = await prisma.user.create({
                    data: {
                        firstname,
                        lastname,
                        email,
                        password: hashedpassword
                    },
                    select: {
                        id: true,
                        firstname: true,
                        lastname: true,
                        email: true,
                        role: true,
                        isActive: true,
                        createdAt: true
                    }
                });
                res.status(201).json(user);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not create user" });
            }
        };
        this.getRecord = async (req, res) => {
            const { id } = req.params;
            try {
                const data = await prisma.user.findUnique({
                    where: { id: Number(id) },
                    omit: {
                        password: true
                    }
                });
                if (!data) {
                    res.status(404).json({ error: "User not found" });
                    return;
                }
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not get user" });
            }
        };
        this.getRecords = async (req, res) => {
            try {
                const data = await prisma.user.findMany({
                    omit: {
                        password: true
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not get users" });
            }
        };
        this.updateRecord = async (req, res) => {
            const { password, ...userData } = req.body;
            const { id } = req.params;
            try {
                const existingUser = await prisma.user.findUnique({
                    where: { id: Number(id) }
                });
                if (!existingUser) {
                    res.status(404).json({ error: "User not found" });
                    return;
                }
                if (typeof password === "string" && password.length > 0) {
                    userData.password = await bcrypt.hash(password, 10);
                }
                const data = await prisma.user.update({
                    where: { id: Number(id) },
                    data: userData,
                    omit: { password: true }
                });
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not update user" });
            }
        };
        this.deleteRecord = async (req, res) => {
            const { id } = req.params;
            try {
                const existingUser = await prisma.user.findUnique({
                    where: { id: Number(id) }
                });
                if (!existingUser) {
                    res.status(404).json({ error: "User not found" });
                    return;
                }
                await prisma.user.delete({
                    where: { id: Number(id) }
                });
                res.json({ message: "User deleted" });
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not delete user" });
            }
        };
    }
}
export const userController = new UserController();
