import SearchPage from "@/components/search";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Search",
  description:
    "Search everything The Babcock Torch has published.",
  path: "/search",
  noindex: true,
});

const Search = () => {
  return <SearchPage />;
};

export default Search;
