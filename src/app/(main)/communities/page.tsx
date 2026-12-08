import CommunitiesHome from "@/components/communities/home";
import { PAGES } from "@/lib/constants";
import { getCommunities, getCommunityPosts } from "@/lib/requests";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Communities",
  description:
    "Campus organisations, clubs and groups at Babcock University, with their latest news and announcements.",
  path: PAGES.communities,
});

const CommunitiesPage = async () => {
  const [{ data: communities }, stories] = await Promise.all([
    getCommunities(),
    getCommunityPosts(),
  ]);

  return (
    <CommunitiesHome
      communities={communities || []}
      stories={stories}
    />
  );
};

export default CommunitiesPage;
