import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { api } from "../lib/api";

const MeSchema = z.object({
  email: z.string(),
  name: z.string(),
  plan: z.string(),
});

export type Me = z.infer<typeof MeSchema>;

export const meQuery = queryOptions({
  queryKey: ["me"],
  queryFn: () => api("/me", MeSchema),
});
