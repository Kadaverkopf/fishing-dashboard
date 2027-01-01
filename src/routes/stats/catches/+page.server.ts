import { db } from "#lib/server/db/index.ts";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
    catches: db
        .select(
            
        )
});