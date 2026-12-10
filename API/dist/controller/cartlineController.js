import { prisma } from "../prisma.js";
class CartlineController {
    constructor() {
        this.createRecord = async (req, res) => {
            const { userId, posterId, quantity } = req.body;
            try {
                const data = await prisma.cartline.create({
                    data: {
                        userId: Number(userId),
                        posterId: Number(posterId),
                        quantity: Number(quantity)
                    }
                });
                res.status(201).json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not create cartline" });
            }
        };
        this.getRecord = async (req, res) => {
            const { id } = req.params;
            try {
                const data = await prisma.cartline.findUnique({
                    where: { id: Number(id) }
                });
                if (!data) {
                    res.status(404).json({ error: "Cartline not found" });
                    return;
                }
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not get cartline" });
            }
        };
        this.getRecords = async (req, res) => {
            try {
                const data = await prisma.cartline.findMany();
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not get cartlines" });
            }
        };
        this.updateRecord = async (req, res) => {
            const { id } = req.params;
            const { userId, posterId, quantity } = req.body;
            try {
                const existingCartline = await prisma.cartline.findUnique({
                    where: { id: Number(id) }
                });
                if (!existingCartline) {
                    res.status(404).json({ error: "Cartline not found" });
                    return;
                }
                const data = await prisma.cartline.update({
                    where: { id: Number(id) },
                    data: {
                        userId: userId === undefined ? undefined : Number(userId),
                        posterId: posterId === undefined ? undefined : Number(posterId),
                        quantity: quantity === undefined ? undefined : Number(quantity)
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not update cartline" });
            }
        };
        this.deleteRecord = async (req, res) => {
            const { id } = req.params;
            try {
                const existingCartline = await prisma.cartline.findUnique({
                    where: { id: Number(id) }
                });
                if (!existingCartline) {
                    res.status(404).json({ error: "Cartline not found" });
                    return;
                }
                await prisma.cartline.delete({
                    where: { id: Number(id) }
                });
                res.json({ message: "Cartline deleted" });
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not delete cartline" });
            }
        };
    }
}
export const cartlineController = new CartlineController();
