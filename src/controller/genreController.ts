import { Request, Response } from "express";
import { prisma } from "../prisma.js";

class GenreController{
    createRecord = async (req: Request, res: Response) => {
        const { title, slug } = req.body;
        try {
            const data = await prisma.genre.create({
                data: { title, slug }
            });
            res.status(201).json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not create genre" });
        }
    }
    getRecord = async (req: Request, res: Response) => {
        const { id } = req.params;
        try {
            const data = await prisma.genre.findUnique({
                where: { id: Number(id) }
            });
            if (!data) {
                res.status(404).json({ error: "Genre not found" });
                return;
            }
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not get genre" });
        }
    }
    getRecords = async (req: Request, res: Response) => {
        try {
            const data = await prisma.genre.findMany();
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not get genres" });
        }
    }
    updateRecord = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { title, slug } = req.body;
        try {
            const existingGenre = await prisma.genre.findUnique({
                where: { id: Number(id) }
            });
            if (!existingGenre) {
                res.status(404).json({ error: "Genre not found" });
                return;
            }

            const data = await prisma.genre.update({
                where: { id: Number(id) },
                data: { title, slug }
            });
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not update genre" });
        }
    }
    deleteRecord = async (req: Request, res: Response) => {
        const { id } = req.params;
        try {
            const existingGenre = await prisma.genre.findUnique({
                where: { id: Number(id) }
            });
            if (!existingGenre) {
                res.status(404).json({ error: "Genre not found" });
                return;
            }

            await prisma.genre.delete({
                where: { id: Number(id) }
            });
            res.json({ message: "Genre deleted" });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Could not delete genre" });
        }
    }
}

export const genreController = new GenreController()