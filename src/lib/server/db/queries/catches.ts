import { db } from "..";
import { desc, eq } from "drizzle-orm";
import { baits, catches, species, spots } from "../schema";

// TODO Understand query
export function getCatchesByUser() {
    return db
        .select({
            id: catches.id,
            species: species.name,
            spot: spots.name,
            bait: baits.name,
            released: catches.released,
            lengthCm: catches.lengthCm,
            weightG: catches.weightG,
            caughtAt: catches.caughtAt,
            note: catches.note
        })
        .from(catches)
        .where()
        .innerJoin(species, eq(catches.speciesId, species.id))
        .leftJoin(spots, eq(catches.spotId, spots.id))
        .leftJoin(baits, eq(catches.baitId, baits.id))
        .orderBy(desc(catches.caughtAt))
        .all();
}

export type CatchRow = ReturnType<typeof getCatchesByUser>[number];