import Link from "next/link";
import { formatDate, type NewsPost } from "@/lib/news";

const NewsList = ({ posts }: { posts: NewsPost[] }) => (
  <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
    {posts.map((post) => (
      <li key={post.slug}>
        <Link href={`/news/${post.slug}`} className="group block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.image} alt={post.imageAlt} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover object-[center_30%]" />
          <h3 className="mt-5 text-2xl text-ccrm-blue underline-offset-4 group-hover:underline">{post.title}</h3>
        </Link>
        <time dateTime={post.date} className="mt-1 block">{formatDate(post.date)}</time>
        <p className="mt-2">{post.summary}</p>
      </li>
    ))}
  </ul>
);

export default NewsList;
