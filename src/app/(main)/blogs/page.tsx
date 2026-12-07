import SectionPage, { PitchButton, SectionFeed } from "@/components/editorial/section-page";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getSectionPosts } from "@/lib/requests";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Blogs",
  description: "First-person campus writing from The Babcock Torch.",
  path: PAGES.blogs,
});

const BlogsPage = async () => {
  const posts = await getSectionPosts("blogs");
  return (
    <SectionPage title="Blogs" action={<PitchButton label="Write for Blogs" />}>
      <SectionFeed posts={posts} />
    </SectionPage>
  );
};

export default BlogsPage;
