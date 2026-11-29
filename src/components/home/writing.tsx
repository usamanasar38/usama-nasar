import { SectionHeading } from "@/components/site/section-heading";
import { PostCard } from "@/components/writing/post-card";
import type { PostSummary } from "@/lib/posts";

/** Latest 4 posts. Not rendered when there are none (drafts are hidden in production). */
export const WritingSection = ({ posts }: { posts: PostSummary[] }) => {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="h-writing"
      className="mt-16 md:mt-20"
      id="writing"
    >
      <SectionHeading
        anchor="writing"
        id="h-writing"
        link={{ label: "All posts", to: "/writing" }}
      >
        Writing
      </SectionHeading>
      <div className="grid gap-x-4 gap-y-8 md:grid-cols-2">
        {posts.slice(0, 4).map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
};
