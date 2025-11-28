import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "kbkicsu1",
  dataset: "production",
apiVersion: "2025-11-28",
  useCdn: true
});
