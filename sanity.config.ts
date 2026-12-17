// ./sanity.config.ts
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schema } from "./src/sanity/schemaTypes";

export default defineConfig({
  name: 'mercy-conference',
  title: 'Mercy Conference',
  projectId: 'm6jvncd2',
  dataset: 'production',
  plugins: [structureTool()],
  schema,
});