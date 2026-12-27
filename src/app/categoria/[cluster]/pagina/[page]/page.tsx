import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 1) return {};
  const canonical =
    pageNum === 1
      ? `${SITE_URL}/categoria/${cluster.id}/`
      : `${SITE_URL}/categoria/${cluster.id}/pagina/${pageNum}/`;
  return {
    title: `${cluster.seoTitle} — Página ${pageNum}`,
    description: cluster.seoDescription,
    alternates: { canonical },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 1) notFound();

  const articles = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      title={cluster.name}
      subtitle={cluster.description}
      badge={`${cluster.icon} ${cluster.badge}`}
      articles={articles}
      currentPage={pageNum}
      basePath={`/categoria/${cluster.id}`}
    />
  );
}
