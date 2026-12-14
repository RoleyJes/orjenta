import PageHeader from "@/components/PageHeader";
import ProjectsWorkspace from "@/features/projects/components/ProjectsWorkspace";
// import AddNewProjectBtn from "@/features/projects/components/AddNewProjectBtn";
import ProjectsStats from "@/features/projects/components/ProjectsStats";
import AddNewClientBtn from "@/features/clients/components/AddNewClientBtn";

function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Projects"
        description="Plan, organize and keep track of your work."
        actions={<AddNewClientBtn />}
        // actions={<AddNewProjectBtn />}
      />

      <ProjectsStats />

      <ProjectsWorkspace />
    </div>
  );
}

export default ProjectsPage;
