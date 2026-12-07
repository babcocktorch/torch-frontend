import SubscribeBox from "@/components/editorial/subscribe-box";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Subscribe",
  description: "Get The Babcock Torch in your inbox.",
  path: PAGES.subscribe,
});

const SubscribePage = () => (
  <main className="w-full max-w-2xl mx-auto px-6 my-12 lg:my-20 flex flex-col gap-8">
    <div className="text-center flex flex-col gap-3">
      <h1 className="font-miller font-semibold text-4xl lg:text-5xl">Subscribe</h1>
      <p className="text-muted-foreground">
        The Torch&apos;s reporting, opinion and arts coverage, sent to your
        inbox. Unsubscribe whenever you like.
      </p>
    </div>
    <SubscribeBox />
  </main>
);

export default SubscribePage;
