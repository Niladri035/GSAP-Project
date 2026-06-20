import { notFound } from "next/navigation";
import ProjectPage from "@/components/ProjectPage";
import { projects } from "@/data/project";

// Tell Next.js which slugs are valid at build time
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | Niladri Santra`,
    description: project.description,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;

  const index = projects.findIndex((p) => p.slug === slug);

  // Slug doesn't match any project → show 404
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <>
      <ProjectPage project={project} nextProject={nextProject} />
    </>
  );
}