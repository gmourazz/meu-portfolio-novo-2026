import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router";
import { LanguageProvider, PortugueseOnly } from "@/i18n/LanguageContext";
import { articleLinks, segmentLinks } from "@/seo/routes";
import { HomePage } from "@/pages/HomePage";
import seo from "@/seo/seo.json";

// Páginas secundárias viram arquivos separados: quem abre só a home não baixa o resto.
const ProjectsPage = lazy(() => import("@/pages/ProjectsPage").then(m => ({ default: m.ProjectsPage })));
const ServicesPage = lazy(() => import("@/pages/ServicesPage").then(m => ({ default: m.ServicesPage })));
const NichePage = lazy(() => import("@/pages/NichePage").then(m => ({ default: m.NichePage })));
const BlogPage = lazy(() => import("@/pages/BlogPage").then(m => ({ default: m.BlogPage })));
const ArticlePage = lazy(() => import("@/pages/ArticlePage").then(m => ({ default: m.ArticlePage })));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage").then(m => ({ default: m.NotFoundPage })));

/** Rotas do site. O roteador fica por fora: BrowserRouter no navegador (main.tsx) e StaticRouter na pré-renderização (entry-server.tsx). */
export default function App() {
  return (
    <LanguageProvider>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/criacao-de-sites" element={<ServicesPage />} />
          {/* Páginas por segmento: só em português, porque atendem buscas brasileiras ("site para advogado"). */}
          {segmentLinks.map(({ to }) => (
            <Route key={to} path={to} element={<PortugueseOnly><NichePage slug={to} /></PortugueseOnly>} />
          ))}
          {/* Blog: só em português, como as páginas por segmento. */}
          <Route path="/blog" element={<PortugueseOnly><BlogPage /></PortugueseOnly>} />
          {articleLinks.map(({ to }) => (
            <Route key={to} path={to} element={<PortugueseOnly><ArticlePage slug={to} /></PortugueseOnly>} />
          ))}
          {/* Páginas antigas viraram seções da home: os endereços continuam valendo e levam à seção equivalente. */}
          {Object.entries(seo.legacyRedirects).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </LanguageProvider>
  );
}
