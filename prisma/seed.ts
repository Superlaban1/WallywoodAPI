/// <reference types="node" />
import { readFileSync } from "node:fs";
import { prisma } from "../src/prisma.js";
import bcrypt from "bcrypt";

const seed = async () => {
    const cartlines = JSON.parse(
        readFileSync("./prisma/data/cartlines.json", "utf-8")
    );
    const genre = JSON.parse(
        readFileSync("./prisma/data/genre.json", "utf-8")
    );
    const genreposterrel = JSON.parse(
        readFileSync("./prisma/data/genrePosterRel.json", "utf-8")
    );
    const poster = JSON.parse(
        readFileSync("./prisma/data/poster.json", "utf-8")
    );
    const user = JSON.parse(
        readFileSync("./prisma/data/user.json", "utf-8")
    );
    const userratings = JSON.parse(
        readFileSync("./prisma/data/userRatings.json", "utf-8")
    );

    await prisma.userRating.deleteMany();
    await prisma.cartline.deleteMany();
    await prisma.genrePosterRel.deleteMany();
    await prisma.poster.deleteMany();
    await prisma.genre.deleteMany();
    await prisma.user.deleteMany();

    for (const userData of user) {
        await prisma.user.create({
            data: {
                ...userData,
                password: await bcrypt.hash(userData.password, 10)
            }
        });
    }
    await prisma.genre.createMany({ 
        data: genre 
    });
    await prisma.poster.createMany({ 
        data: poster 
    });
    await prisma.genrePosterRel.createMany({ 
        data: genreposterrel 
    });
    await prisma.cartline.createMany({ 
        data: cartlines 
    });
    await prisma.userRating.createMany({ 
        data: userratings 
    });

    console.log("Seeding completed");
};

seed().finally(() => prisma.$disconnect());