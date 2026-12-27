import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Tapas de Inodoro | ${SITE_DOMAIN}`,
  description:
    "Índice completo de guías técnicas, compatibilidades por fabricante y comparativas de tapas universales, cierre amortiguado, bidés electrónicos y bisagras activas en QueTapaLePongo.com.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Índice Completo de Guías y Comparativas"
      subtitle="Todas las comparativas verificadas de Amazon, análisis por modelo de sanitario, guías de medición, instalación de agujeros ciegos y tapas bidé activas actualmente."
      badge="📚 Biblioteca Verificada QueTapaLePongo.com"
      articles={published}
      currentPage={1}
      basePath="/guias"
    />
  );
}
