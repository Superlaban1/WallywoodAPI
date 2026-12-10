import { prisma } from "../prisma.js";
class GenreController {
    constructor() {
        this.createRecord = async (req, res) => {
            const { title, slug } = req.body;
            try {
                const data = await prisma.genre.create({
                    data: { title, slug }
                });
                res.status(201).json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not create genre" });
            }
        };
        this.getRecord = async (req, res) => {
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
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not get genre" });
            }
        };
        this.getRecords = async (req, res) => {
            try {
                const data = await prisma.genre.findMany();
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not get genres" });
            }
        };
        this.updateRecord = async (req, res) => {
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
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not update genre" });
            }
        };
        this.deleteRecord = async (req, res) => {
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
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not delete genre" });
            }
        };
    }
}
export const genreController = new GenreController();
