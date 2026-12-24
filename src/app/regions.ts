import { data } from "../assets/data/data-new";

/** Anchor of the region on the homepage, e.g. "Krušné hory" → "krusne-hory". */
const getRegionId = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z]+/g, "-");

const [first, second, ...rest] = data;

/** The two biggest regions go first, the others alphabetically. */
export const regions = [
  first,
  second,
  ...rest.sort((a, b) => a.name.localeCompare(b.name, "cs")),
].map((district) => ({ ...district, id: getRegionId(district.name) }));

export type Region = (typeof regions)[number];
