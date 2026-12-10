import { prisma } from "../prisma.js";
class GenrePosterRelController {
    constructor() {
        this.createRecord = async (req, res) => {
            const { genreId, posterId } = req.body;
            try {
                const data = await prisma.genrePosterRel.create({
                    data: {
                        genreId: Number(genreId),
                        posterId: Number(posterId)
                    }
                });
                res.status(201).json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not create genre-poster relation" });
            }
        };
        this.getRecord = async (req, res) => {
            const { genreId, posterId } = req.params;
            try {
                const data = await prisma.genrePosterRel.findUnique({
                    where: {
                        genreId_posterId: {
                            genreId: Number(genreId),
                            posterId: Number(posterId)
                        }
                    }
                });
                if (!data) {
                    res.status(404).json({ error: "Genre-poster relation not found" });
                    return;
                }
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not get genre-poster relation" });
            }
        };
        this.getRecords = async (req, res) => {
            try {
                const data = await prisma.genrePosterRel.findMany();
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not get genre-poster relations" });
            }
        };
        this.updateRecord = async (req, res) => {
            const { genreId, posterId } = req.params;
            const { newGenreId, newPosterId } = req.body;
            const oldRelation = {
                genreId: Number(genreId),
                posterId: Number(posterId)
            };
            try {
                const existingRelation = await prisma.genrePosterRel.findUnique({
                    where: { genreId_posterId: oldRelation }
                });
                if (!existingRelation) {
                    res.status(404).json({ error: "Genre-poster relation not found" });
                    return;
                }
                const data = await prisma.genrePosterRel.update({
                    where: { genreId_posterId: oldRelation },
                    data: {
                        genreId: newGenreId === undefined ? undefined : Number(newGenreId),
                        posterId: newPosterId === undefined ? undefined : Number(newPosterId)
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not update genre-poster relation" });
            }
        };
        this.deleteRecord = async (req, res) => {
            const { genreId, posterId } = req.params;
            const where = {
                genreId_posterId: {
                    genreId: Number(genreId),
                    posterId: Number(posterId)
                }
            };
            try {
                const existingRelation = await prisma.genrePosterRel.findUnique({ where });
                if (!existingRelation) {
                    res.status(404).json({ error: "Genre-poster relation not found" });
                    return;
                }
                await prisma.genrePosterRel.delete({ where });
                res.json({ message: "Genre-poster relation deleted" });
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Could not delete genre-poster relation" });
            }
        };
    }
}
export const genrePosterRelController = new GenrePosterRelController();
