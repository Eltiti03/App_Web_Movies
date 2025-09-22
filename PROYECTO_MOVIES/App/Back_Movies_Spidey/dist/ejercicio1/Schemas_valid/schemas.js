import z from "zod";
export const spideySchema = z.object({
    "#TITLE": z.string().nonempty("El titulo es obligatorio..."),
    "#YEAR": z.number().int().min(1900).lt(9999),
    "#RANK": z.number().positive().lt(10.0),
    "#ACTORS": z.string()
});
export function validateMovie(obj) {
    return spideySchema.safeParse(obj);
}
export function patchMovie(obj) {
    return spideySchema.partial().safeParse(obj);
}
