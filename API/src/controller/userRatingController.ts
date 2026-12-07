import { Request, Response } from "express";
import { prisma } from "../prisma.js";

class UserRatingsController{
    createRecord = async (req: Request, res: Response) => {
        const { userId, posterId, numStars } = req.body;
        try {
            const data = await prisma.userRating.create({
                data: {
                    userId: Number(userId),
                    posterId: Number(posterId),
                    numStars: Number(numStars)
                }
            });
            res.status(201).json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not create user rating" });
        }
    }
    getRecord = async (req: Request, res: Response) => {
        const { id } = req.params;
        try {
            const data = await prisma.userRating.findUnique({
                where: { id: Number(id) }
            });
            if (!data) {
                res.status(404).json({ error: "User rating not found" });
                return;
            }
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not get user rating" });
        }
    }
    getRecords = async (req: Request, res: Response) => {
        try {
            const data = await prisma.userRating.findMany();
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not get user ratings" });
        }
    }
    updateRecord = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { userId, posterId, numStars } = req.body;
        try {
            const existingRating = await prisma.userRating.findUnique({
                where: { id: Number(id) }
            });
            if (!existingRating) {
                res.status(404).json({ error: "User rating not found" });
                return;
            }

            const data = await prisma.userRating.update({
                where: { id: Number(id) },
                data: {
                    userId: userId === undefined ? undefined : Number(userId),
                    posterId: posterId === undefined ? undefined : Number(posterId),
                    numStars: numStars === undefined ? undefined : Number(numStars)
                }
            });
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not update user rating" });
        }
    }
    deleteRecord = async (req: Request, res: Response) => {
        const { id } = req.params;
        try {
            const existingRating = await prisma.userRating.findUnique({
                where: { id: Number(id) }
            });
            if (!existingRating) {
                res.status(404).json({ error: "User rating not found" });
                return;
            }

            await prisma.userRating.delete({
                where: { id: Number(id) }
            });
            res.json({ message: "User rating deleted" });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not delete user rating" });
        }
    }
}

export const userRatingsController = new UserRatingsController()