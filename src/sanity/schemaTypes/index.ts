import { type SchemaTypeDefinition } from "sanity";
import { siteConfigType } from "./siteConfig";
import { projectType } from "./project";
import { postType } from "./post";
import { experienceType } from "./experience";
import {
  bucketListItemType,
  guestbookEntryType,
  techItemType,
  useItemType,
} from "./misc";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteConfigType,
  projectType,
  postType,
  experienceType,
  techItemType,
  useItemType,
  guestbookEntryType,
  bucketListItemType,
];
