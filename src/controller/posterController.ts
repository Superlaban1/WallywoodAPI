import { Request, Response } from "express";
import { prisma } from "../prisma.js";

class PosterController{
    createRecord = async (req: Request, res: Response) => {
        const { name, slug, description, image, width, height, price, stock } = req.body;
        try {
            const data = await prisma.poster.create({
                data: {
                    name,
                    slug,
                    description,
                    image,
                    width,
                    height,
                    price,
                    stock
                }
            });
            res.status(201).json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not create poster" });
        }
    }
    getRecord = async (req: Request, res: Response) => {
        const { id } = req.params;
        try {
            const data = await prisma.poster.findUnique({
                where: { id: Number(id) }
            });
            if (!data) {
                res.status(404).json({ error: "Poster not found" });
                return;
            }
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not get poster" });
        }
    }
    getRecords = async (req: Request, res: Response) => {
        try {
            const data = await prisma.poster.findMany();
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not get posters" });
        }
    }
    updateRecord = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { name, slug, description, image, width, height, price, stock } = req.body;
        try {
            const existingPoster = await prisma.poster.findUnique({
                where: { id: Number(id) }
            });
            if (!existingPoster) {
                res.status(404).json({ error: "Poster not found" });
                return;
            }

            const data = await prisma.poster.update({
                where: { id: Number(id) },
                data: {
                    name,
                    slug,
                    description,
                    image,
                    width,
                    height,
                    price,
                    stock
                }
            });
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not update poster" });
        }
    }
    deleteRecord = async (req: Request, res: Response) => {
        const { id } = req.params;
        try {
            const existingPoster = await prisma.poster.findUnique({
                where: { id: Number(id) }
            });
            if (!existingPoster) {
                res.status(404).json({ error: "Poster not found" });
                return;
            }

            await prisma.poster.delete({
                where: { id: Number(id) }
            });
            res.json({ message: "Poster deleted" });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not delete poster" });
        }
    }
}

export const posterController = new PosterController()