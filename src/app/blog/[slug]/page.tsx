import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import ScrollProgressBar from "@/components/blog/ScrollProgressBar";
import ReadingAnimations from "@/components/blog/ReadingAnimations";
import NewsletterCTA from "@/components/blog/NewsletterCTA";
import { BLOG_POSTS } from "@/data/blogPosts";
import "../../../styles/blog.css";
import "../../../styles/about.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return {
      title: "Article Not Found | Music Tutorship",
    };
  }
  return {
    title: `${post.title} | Music Tutorship`,
    description: post.desc,
    openGraph: {
      title: `${post.title} | Music Tutorship`,
      description: post.desc,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const ContentComponent = post.contentComponent;

  return (
    <>
      <ScrollProgressBar />
      <ReadingAnimations />

      <article className="blog-detail-wrapper">
        <div className="blog-detail-container">
          
          <header className="blog-post-header">
            <div className="blog-post-meta">
              <span className="blog-post-category">{post.category}</span>
              <span>•</span>
              <time dateTime={post.date}>{post.date}</time>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
            
            <h1 className="blog-post-title animate-on-scroll visible">
              {post.title}
            </h1>
            
            <p className="blog-post-subtitle animate-on-scroll visible">
              {post.desc}
            </p>
          </header>

          <div 
            className="featured-image audio-wave-hover animate-on-scroll visible blog-banner-image" 
            style={{ marginBottom: "3rem" }}
          >
            <Image 
              src={post.image} 
              alt={post.title} 
              fill 
              sizes="(max-width: 1024px) 100vw, 800px" 
              className="article-img-inner"
              style={{ objectFit: "cover" }}
              priority
            />
          </div>

          <div className="blog-post-divider" aria-hidden="true">
            <span className="divider-line"></span>
            <div className="divider-wave">
              <span className="divider-bar"></span>
              <span className="divider-bar"></span>
              <span className="divider-bar"></span>
              <span className="divider-bar"></span>
              <span className="divider-bar"></span>
            </div>
            <span className="divider-line"></span>
          </div>

          <ContentComponent />

          <NewsletterCTA />

        </div>
      </article>
    </>
  );
}