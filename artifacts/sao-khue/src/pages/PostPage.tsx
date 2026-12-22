import { useEffect } from "react";
import { Link, useLocation, useParams } from "wouter";
import { Calendar, Clock3, ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { CTABanner } from "@/components/CTABanner";
import { PageBanner } from "@/components/PageBanner";
import { Button } from "@/components/ui/button";
import { useGetPostBySlug, useListPosts } from "@workspace/api-client-react";
import { getFallbackPost, shouldNoindexPostSlug } from "@workspace/seed-content";
import { resolvePost, resolvePosts } from "@/lib/posts-with-fallback";
import { resolveLogoUrl, useNavMenu, useSiteSettings } from "@/lib/site-settings";
import { usePageSeo } from "@/hooks/use-page-seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
  absoluteUrl,
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildServiceSchema,
  buildFAQSchema,
  buildHowToSchema,
  buildPostBreadcrumbItems,
  extractFaqFromArticleHtml,
  extractHowToStepsFromArticleHtml,
  findMenuSectionPathForPost,
  truncateMeta,
  SEO_TITLE_MAX,
  seoBrandName,
} from "@/lib/seo";
import { postMatchesSubSlug } from "@/lib/menu-posts";
import { normalizeCategory } from "@/lib/categories";
import { resolvePostSlugAlias } from "@/lib/legacy-redirects";
import {
  getPostPublicPath,
  getPostUrlLeaf,
  parsePostPathFromLocation,
  resolvePostSlugFromCategorySegment,
} from "@/lib/post-url";
import { renderArticleBody, resolvePostImageAlt } from "@/lib/post-body";
import { PostHubLinksSection } from "@/components/PostHubLinksSection";
import { MoneyPageTrustBlock } from "@/components/MoneyPageTrustBlock";

function estimateReadingMinutes(content: string) {
  const words = content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export default function PostPage() {
  const [location] = useLocation();
  const params = useParams<{ slug: string }>();
  const pathInfo = parsePostPathFromLocation(location);
  const segment = params.slug ?? pathInfo.segment ?? "";
  const site = useSiteSettings();
  const menu = useNavMenu();
  const brandName = site.companyName || "Kiến Trúc Sao Khuê";
  const brandSeo = seoBrandName(site.companyName);
  const { data: posts } = useListPosts({ limit: 48 });
  const allPosts = resolvePosts(posts);

  const slug = (() => {
    if (pathInfo.mode === "category" && pathInfo.category && segment) {
      const resolved =
        resolvePostSlugFromCategorySegment(pathInfo.category, segment, allPosts, menu) ??
        segment;
      return resolvePostSlugAlias(resolved);
    }
    return resolvePostSlugAlias(segment);
  })();

  const { data: postFromApi, isLoading } = useGetPostBySlug(slug, {
    ...({ retry: false } as any),
  });
  const bundledPost = slug ? getFallbackPost(slug) : undefined;
  const post = resolvePost(slug, postFromApi) ?? bundledPost;
  const postSubSlug = post ? getPostUrlLeaf(post, menu) : null;
  const sectionPath = post ? findMenuSectionPathForPost(post, menu) : null;
  const relatedPosts = resolvePosts(posts)
    .filter((item) => {
      if (item.slug === slug) return false;
      if (!post) return false;
      if (postSubSlug) return postMatchesSubSlug(item, postSubSlug, menu);
      return normalizeCategory(item.category) === normalizeCategory(post.category);
    })
    .slice(0, 3);
  const articleBody = post ? renderArticleBody(post) : null;
  const readingMinutes = articleBody
    ? estimateReadingMinutes(articleBody.html)
    : null;
  const showHeroImage = Boolean(
    post?.imageUrl?.trim() && articleBody && !articleBody.featuredInjected,
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const postPath = post ? getPostPublicPath(post, menu) : undefined;
  const postFaq =
    post?.content && /<h2[^>]*>[^<]*(?:FAQ|Câu hỏi)/i.test(post.content)
      ? extractFaqFromArticleHtml(post.content)
      : [];
  const postTitle = post
    ? truncateMeta(
        post.metaTitle?.trim() || `${post.title} | ${brandSeo}`,
        SEO_TITLE_MAX,
      )
    : isLoading
      ? `Đang tải... | ${brandSeo}`
      : brandName;
  const postDescription = post
    ? post.metaDescription?.trim() || post.excerpt || ""
    : "";

  const breadcrumbItems = post ? buildPostBreadcrumbItems(post, menu) : [];

  const seoPost = post ?? bundledPost;
  const seoPath = seoPost ? getPostPublicPath(seoPost, menu) : undefined;
  const isRepairService = seoPost?.slug === "sua-nha-tron-goi-tphcm";
  const isTurnkeyService = seoPost?.slug === "xay-nha-tron-goi-tphcm";
  const isVillaDesign = seoPost?.slug === "thiet-ke-biet-thu";
  const isVillaBuild = seoPost?.slug === "xay-dung-biet-thu";
  const isContractorPage = seoPost?.slug === "cong-ty-xay-dung-tphcm";
  const isServicePage = isRepairService || isTurnkeyService || isVillaDesign || isVillaBuild;
  const postNoindex =
    Boolean((seoPost as { noindex?: boolean } | undefined)?.noindex) ||
    (seoPost ? shouldNoindexPostSlug(seoPost.slug) : false);

  usePageSeo(
    seoPost && seoPath
      ? {
          title: postTitle,
          description: postDescription,
          path: seoPath,
          keywords: seoPost.metaKeywords?.trim(),
          ogImage: seoPost.imageUrl,
          ogImageAlt: resolvePostImageAlt(seoPost),
          ogType: "article",
          publishedTime: seoPost.createdAt,
          modifiedTime: seoPost.updatedAt,
          noindex: postNoindex,
          jsonLd: [
            isServicePage
              ? buildServiceSchema({
                  name: isTurnkeyService
                    ? "Xây nhà trọn gói TPHCM"
                    : isVillaDesign
                      ? "Thiết kế biệt thự"
                      : isVillaBuild
                        ? "Xây dựng biệt thự"
                        : seoPost.title,
                  description: postDescription,
                  url: absoluteUrl(seoPath),
                  providerName: brandName,
                  serviceType: isTurnkeyService
                    ? "Xây nhà trọn gói TPHCM"
                    : isVillaDesign
                      ? "Thiết kế biệt thự"
                      : isVillaBuild
                        ? "Xây dựng biệt thự"
                        : "Sửa nhà trọn gói",
                  areaServed: "Thành phố Hồ Chí Minh",
                  image: seoPost.imageUrl,
                  telephone:
                    isTurnkeyService || isRepairService || isVillaDesign || isVillaBuild
                      ? "+84909075668"
                      : undefined,
                  streetAddress:
                    isTurnkeyService || isRepairService ? "21 Đường 9B, KDC Gia Hoà, P. Phước Long" : undefined,
                  pricePerSqm: isTurnkeyService
                    ? { low: 4850000, high: 6700000 }
                    : isRepairService
                      ? { low: 1500000, high: 15000000 }
                      : isVillaBuild
                        ? { low: 5500000, high: 8000000 }
                        : undefined,
                  offerDescription: isRepairService
                    ? "Đơn giá tham khảo theo m² sàn (sơn lát nhẹ đến cải tạo toàn căn). Bóc theo hạng mục sau khảo sát."
                    : isVillaBuild
                      ? "Đơn giá tham khảo mỗi m² sàn biệt thự. Chưa gồm sân, hàng rào, hồ và phào chỉ."
                      : undefined,
                  dateModified: isServicePage ? seoPost.updatedAt : undefined,
                })
              : buildArticleSchema({
                  headline: seoPost.title,
                  description: postDescription,
                  image: seoPost.imageUrl,
                  articleBody: seoPost.content ?? "",
                  datePublished: seoPost.createdAt,
                  dateModified: seoPost.updatedAt,
                  authorName: brandName,
                  url: absoluteUrl(seoPath),
                  publisherLogoUrl: absoluteUrl(resolveLogoUrl(site.logoUrl)),
                }),
            buildBreadcrumbSchema(breadcrumbItems),
            ...(postFaq.length > 0 ? [buildFAQSchema(postFaq)] : []),
            ...(isTurnkeyService && seoPost?.content
              ? [
                  buildHowToSchema(
                    "Quy trình xây nhà trọn gói TPHCM",
                    extractHowToStepsFromArticleHtml(seoPost.content),
                  ),
                ].filter((schema) => (schema.step as unknown[]).length >= 3)
              : []),
            ...(isContractorPage && seoPost?.content
              ? [
                  buildHowToSchema(
                    "Quy trình làm việc với công ty xây dựng TP.HCM",
                    extractHowToStepsFromArticleHtml(seoPost.content),
                  ),
                ].filter((schema) => (schema.step as unknown[]).length >= 3)
              : []),
          ],
        }
      : !isLoading && slug && !bundledPost
        ? {
            title: `Không tìm thấy bài viết | ${brandSeo}`,
            description: "Bài viết không tồn tại hoặc đã được di chuyển.",
            path: location.split("?")[0],
            noindex: true,
          }
        : null,
  );

  return (
    <PageShell>
      <PageBanner title={post?.title ?? (isLoading ? "Đang tải..." : "Bài viết")}>
        {breadcrumbItems.length > 0 && (
          <Breadcrumbs items={breadcrumbItems} light className="mt-4" />
        )}
      </PageBanner>

      <article
        className="site-container max-w-4xl pb-8 pt-4 md:pb-12 md:pt-6"
        itemScope
        itemType={
          slug === "sua-nha-tron-goi-tphcm" || slug === "xay-nha-tron-goi-tphcm"
            ? "https://schema.org/Service"
            : "https://schema.org/BlogPosting"
        }
      >
        <Button asChild variant="ghost" className="mb-6 -ml-2 text-primary hover:text-primary">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Quay lại
          </Link>
        </Button>

        {isLoading && (
          <div className="content-card animate-pulse space-y-4 p-8">
            <div className="h-4 w-1/3 rounded bg-slate-200" />
            <div className="h-64 rounded-xl bg-slate-200" />
            <div className="h-4 w-full rounded bg-slate-200" />
            <div className="h-4 w-5/6 rounded bg-slate-200" />
          </div>
        )}

        {!isLoading && !post && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center text-amber-950">
            <p className="text-lg font-semibold">Không tìm thấy bài viết</p>
            <p className="mt-2 text-sm text-amber-900/80">
              Đường dẫn có thể đã đổi. Vui lòng xem{" "}
              <Link href="/dich-vu" className="font-semibold text-primary underline">
                dịch vụ
              </Link>
              ,{" "}
              <Link href="/tin-tuc" className="font-semibold text-primary underline">
                tin tức
              </Link>{" "}
              hoặc{" "}
              <Link href="/lien-he" className="font-semibold text-primary underline">
                liên hệ tư vấn
              </Link>
              .
            </p>
          </div>
        )}

        {post && (
          <div className="content-card">
            <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-6 py-4 text-sm text-slate-500 md:px-10">
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {new Date(post.createdAt).toLocaleDateString("vi-VN")}
              </span>
              {readingMinutes && (
                <span className="flex items-center gap-1">
                  <Clock3 size={14} />
                  {readingMinutes} phút đọc
                </span>
              )}
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase text-primary">
                {post.category}
              </span>
            </div>

            <div className="p-6 md:p-10">
              {showHeroImage && (
                <img
                  src={post.imageUrl}
                  alt={articleBody?.imageAlt ?? resolvePostImageAlt(post)}
                  width={1200}
                  height={630}
                  className="mb-8 max-h-[460px] w-full rounded-xl object-cover"
                  loading="eager"
                  fetchPriority="high"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              )}
              {post.excerpt && (
                <p className="mb-8 border-l-4 border-accent bg-slate-50 py-3 pl-5 text-lg italic leading-relaxed text-slate-700">
                  {post.excerpt}
                </p>
              )}
              <div
                className="prose-article"
                itemProp="articleBody"
                dangerouslySetInnerHTML={{
                  __html: articleBody?.html ?? "",
                }}
              />
            </div>
          </div>
        )}

        {post && <MoneyPageTrustBlock slug={post.slug} />}

        {post && (
          <PostHubLinksSection slug={post.slug} category={post.category} />
        )}

        {post && sectionPath && (
          <p className="mt-8 text-center text-sm text-slate-600">
            <Link
              href={sectionPath}
              className="font-semibold text-primary hover:text-accent"
            >
              ← Xem tất cả bài trong mục này
            </Link>
          </p>
        )}

        {post && relatedPosts.length > 0 && (
          <section className="content-card mt-10 p-6 md:p-8">
            <h2 className="text-xl font-bold text-primary">Bài viết liên quan</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {relatedPosts.map((item) => (
                <Link
                  key={item.id}
                  href={getPostPublicPath(item, menu)}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition hover:border-primary hover:bg-white hover:shadow-md"
                >
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={resolvePostImageAlt(item)}
                      className="h-32 w-full object-cover transition group-hover:scale-105"
                    />
                  )}
                  <div className="p-4">
                    <div className="text-xs font-semibold uppercase text-primary">
                      {item.category}
                    </div>
                    <div className="mt-2 line-clamp-2 font-bold text-slate-900 group-hover:text-primary">
                      {item.title}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <CTABanner />
    </PageShell>
  );
}
