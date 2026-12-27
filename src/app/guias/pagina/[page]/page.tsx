import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 1) return {};
  const canonical =
    pageNum === 1 ? `${SITE_URL}/guias/` : `${SITE_URL}/guias/pagina/${pageNum}/`;
  return {
    title: `Guías y Comparativas de Tapas de Inodoro — Página ${pageNum} | ${SITE_DOMAIN}`,
    description:
      "Listado paginado de comparativas de tapas de inodoro, bidés electrónicos, herrajes y tutoriales de instalación y mantenimiento.",
    alternates: { canonical },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 1) notFound();

  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });
  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      title="Índice Completo de Guías y Comparativas"
      subtitle="Todas las comparativas verificadas de Amazon, análisis por modelo de sanitario, guías de medición e instalación activas actualmente."
      badge="📚 Biblioteca Verificada QueTapaLePongo.com"
      articles={published}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
