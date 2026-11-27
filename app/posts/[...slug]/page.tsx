/* 文章详情页 */
import { notFound } from "next/navigation";
import { allPosts } from "contentlayer/generated";

import { Metadata } from "next";
import { Mdx } from "@/components/mdx-components";
import { formatDate } from "@/app/utils";
import Giscus from "@/components/giscus";

interface PostProps {
  params: {
    slug: string[];
  };
}

async function getPostFromParams(params: PostProps["params"]) {
  const slug = params?.slug?.join("/");
  const post = allPosts.find((post) => post.slugAsParams === slug);

  if (!post) {
    null;
  }

  return post;
}

export async function generateMetadata({
  params,
}: PostProps): Promise<Metadata> {
  const post = await getPostFromParams(params);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export async function generateStaticParams(): Promise<PostProps["params"][]> {
  return allPosts.map((post) => ({
    slug: post.slugAsParams.split("/"),
  }));
}

export default async function PostPage({ params }: PostProps) {
  const post = await getPostFromParams(params);

  if (!post) {
    notFound();
  }

  const wordCount = post.body.raw
    .trim()
    .replace(/[\r\n\t]+/g, " ")
    .replace(/([^\x00-\xff])/g, " $1 ") // 将中文字符与其他字符间添加空格
    .split(/\s+/) // 以空白字符分割
    .filter((word) => word !== "").length; // 过滤空字符串

  const readingSpeed = 200;
  const readingTime = Math.ceil(wordCount / readingSpeed); // 向上取整

  return (
    <article className="py-6 prose dark:prose-invert">
      <h1 className="mb-2.5">{post.title}</h1>
      {post.description && (
        <p className="text-xl my-0 text-slate-700 dark:text-slate-200">
          {post.description}
        </p>
      )}
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {formatDate(post.date)} • {wordCount} words • {readingTime} min read
      </p>
      <hr className="my-4" />
      <Mdx code={post.body.code} />
      <Giscus />
    </article>
  );
}
