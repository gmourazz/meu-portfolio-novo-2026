import { SubpageHeader } from '@/shared/ui/SubpageHeader';
import { useMessages } from '@/i18n/useMessages';

/** Menu da página de projetos: volta ao portfólio, página atual e contato. */
export function ProjectsHeader() {
  const t = useMessages().allProjects;
  return <SubpageHeader back={t.back} current={t.current} cta={t.contact} ctaHref="/#contato" />;
}
