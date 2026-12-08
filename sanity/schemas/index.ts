import blockContent from "./blockContent";
import category from "./category";
import post from "./post";
import author from "./author";
import masthead from "./masthead";
import mastheadGuard from "./mastheadGuard";
import editorsChoice from "./editorsChoice";
import policyPage from "./policyPage";
import promo from "./promo";
import railModules from "./railModules";
import { photoBlock, photoEssayBody, photoPair } from "./objects";

export const schemaTypes = [
  post,
  author,
  category,
  blockContent,
  photoBlock,
  photoPair,
  photoEssayBody,
  masthead,
  mastheadGuard,
  editorsChoice,
  policyPage,
  promo,
  railModules,
];

/** Document types edited as a single fixed document. */
export const SINGLETONS = [
  { type: "editorsChoice", title: "Editors' Choice" },
  { type: "policyPage", title: "Policy page" },
  { type: "railModules", title: "Homepage rail" },
];
