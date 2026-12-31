import { z } from "zod";

const projetSchema = z.object({
  titre: z.string().min(1, "Le titre est requis"),
  description: z.string().min(1, "Description du projet requise"),
  tags: z.string().min(1, "Au moins un tag est necessaire"),
  notes: z.string(),
  etat: z.string(),
});

const tagSchema = z.object({
  libelle: z.string().min(1, "Au moins un caractere est necessaire"),
});

export { tagSchema, projetSchema };
