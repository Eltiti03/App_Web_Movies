import z from "zod";

export const spideySchema = z.object({
  IMDB_ID: z.string().uuid().optional(),
  TITLE: z.string().nonempty("El titulo es obligatorio..."),
  YEARS: z.number().int().min(1900).lt(9999),
  RANKING: z.number().positive(),
  ACTORS: z.string(),
});

export const clientSchema = z.object({
  USER: z.string(),
  PASSWORD: z.string(),
});

export function validateClient(obj: Object) {
  return clientSchema.safeParse(obj);
}

export function validateMovie(obj: Object) {
  return spideySchema.safeParse(obj);
}

export function patchMovie(obj: Object) {
  //El partial hace que las propiedades sean opcionales y se editen unicamente las que se inserten

  return spideySchema.partial().safeParse(obj);
}
