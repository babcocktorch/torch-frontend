import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
// import TorchAIPageContent from "./content";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Ask the Torch AI",
  description:
    "Ask questions about The Babcock Torch's reporting and get answers drawn from it.",
  path: PAGES.ask_the_torch_ai,
  noindex: true,
});

const AskTheTorchAIPage = () => {
  return <></>;
  // return <TorchAIPageContent />;
};

export default AskTheTorchAIPage;
