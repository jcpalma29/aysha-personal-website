import { HomeHero } from "@/components/home/HomeHero";
import { ProjectsShowcase } from "@/components/home/ProjectsShowcase";
import { EmptyState } from "@/components/sections/EmptyState";
import { ImageTextBlock } from "@/components/sections/ImageTextBlock";
import { ValuesFeature } from "@/components/sections/ValuesFeature";
import { getGlobal, getHomePage, getProjects, getProjectsPage } from "@/lib/strapi/api";

/** Home page composition, shared by `/` and `/contact` (which opens the contact panel on top). */
export async function HomePageContent() {
  const [home, global, projects, projectsPage] = await Promise.all([
    getHomePage(),
    getGlobal(),
    getProjects(),
    getProjectsPage(),
  ]);

  if (!home) return <EmptyState />;

  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <HomeHero hero={home.hero} siteName={global?.siteName ?? "AYSHA"} />
      <ImageTextBlock id="intro" section={home.intro} theme="dark" />
      <ProjectsShowcase
        heading={home.projectsHeading}
        link={home.projectsLink}
        counterLabel={home.projectsCounterLabel}
        projects={featured.length ? featured : projects.slice(0, 3)}
        totalProjects={projects.length}
        labels={projectsPage}
      />
      <ValuesFeature section={home.approach} />
    </>
  );
}
