import { prisma } from "../prisma.js";
class PosterController {
    constructor() {
        this.createRecord = async (req, res) => {
            const { name, slug, description, image, width, height, price, stock, genreIds } = req.body;
            if (!Array.isArray(genreIds)) {
                return res.status(400).json({ error: "genreIds must be an array" });
            }
            try {
                const data = await prisma.poster.create({
                    data: {
                        name,
                        slug,
                        description,
                        image,
                        width: Number(width),
                        height: Number(height),
                        price: Number(price),
                        stock: Number(stock),
                        genrePosterRels: {
                            create: genreIds.map((genreId) => ({
                                genre: {
                                    connect: { id: Number(genreId) }
                                }
                            }))
                        }
                    },
                    include: {
                        genrePosterRels: {
                            include: { genre: true }
                        }
                    }
                });
                res.status(201).json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not create poster" });
            }
        };
        this.getRecord = async (req, res) => {
            const { id } = req.params;
            try {
                const data = await prisma.poster.findUnique({
                    where: { id: Number(id) },
                    include: {
                        genrePosterRels: {
                            include: { genre: true }
                        }
                    }
                });
                if (!data) {
                    res.status(404).json({ error: "Poster not found" });
                    return;
                }
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not get poster" });
            }
        };
        this.getRecords = async (req, res) => {
            try {
                const data = await prisma.poster.findMany({
                    include: {
                        genrePosterRels: {
                            include: { genre: true }
                        }
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not get posters" });
            }
        };
        this.updateRecord = async (req, res) => {
            const { id } = req.params;
            const { name, slug, description, image, width, height, price, stock, genreIds } = req.body;
            if (genreIds !== undefined && !Array.isArray(genreIds)) {
                return res.status(400).json({ error: "genreIds must be an array" });
            }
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
                        width: width === undefined ? undefined : Number(width),
                        height: height === undefined ? undefined : Number(height),
                        price: price === undefined ? undefined : Number(price),
                        stock: stock === undefined ? undefined : Number(stock),
                        genrePosterRels: genreIds === undefined ? undefined : {
                            deleteMany: {},
                            create: genreIds.map((genreId) => ({
                                genre: {
                                    connect: { id: Number(genreId) }
                                }
                            }))
                        }
                    },
                    include: {
                        genrePosterRels: {
                            include: { genre: true }
                        }
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not update poster" });
            }
        };
        this.deleteRecord = async (req, res) => {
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
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not delete poster" });
            }
        };
    }
}
export const posterController = new PosterController();
