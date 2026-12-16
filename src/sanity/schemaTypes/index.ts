import type { SchemaTypeDefinition } from "sanity";
import { artistType } from "./artist";
import { blockContentType } from "./blockContent";
import { postType } from "./post";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [artistType, blockContentType, postType],
};