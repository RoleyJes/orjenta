import { useGetBoardProjects } from "../hooks/useGetBoardProjects";
import ProjectColumn from "./ProjectColumn";

const columns = [
  {
    status: "planning",
    title: "Planning",
    color: "purple",
  },
  {
    status: "in_progress",
    title: "In Progress",
    color: "blue",
  },
  {
    status: "on_hold",
    title: "On Hold",
    color: "amber",
  },
  {
    status: "completed",
    title: "Completed",
    color: "green",
  },
] as const;

function ProjectsBoard() {
  const { data: projects, error, isPending } = useGetBoardProjects();

  const columnsWithProjects = columns.map((col) => {
    const filteredProjects = (projects ?? []).filter(
      (p) => p.status === col.status,
    );

    return {
      ...col,
      projects: filteredProjects,
    };
  });

  if (isPending) return <div>Loading...</div>;

  if (error) return <div>Error: {error.message}</div>;

  // if (projects?.length === 0) {
  //   return <div>No projects yet. Create your first project!</div>;
  // }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {columnsWithProjects.map((column) => (
        <ProjectColumn
          key={column.status}
          projects={column.projects}
          status={column.status}
          title={column.title}
          color={column.color}
        />
      ))}
    </div>
  );
}

export default ProjectsBoard;
