import type { Project, ProjectStatus } from "@/types/projects";
import ProjectCard from "./ProjectCard";

type ColumnColor = "purple" | "blue" | "amber" | "green";

interface ProjectColumnProps {
  status: ProjectStatus;
  projects: Project[];
  title: string;
  color: ColumnColor;
}

const colorStyles = {
  purple: {
    background: "bg-violet-50 dark:bg-violet-950/20",
    indicator: "bg-violet-500",
    count:
      "bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300",
  },
  blue: {
    background: "bg-blue-50 dark:bg-blue-950/20",
    indicator: "bg-blue-500",
    count: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
  },
  amber: {
    background: "bg-amber-50 dark:bg-amber-950/20",
    indicator: "bg-amber-500",
    count:
      "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
  },
  green: {
    background: "bg-emerald-50 dark:bg-emerald-950/20",
    indicator: "bg-emerald-500",
    count:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
  },
};

// function ProjectColumn({ status, projects, title, color }: ProjectColumnProps) {
//   const styles = colorStyles[color];

//   return (
//     <div
//       className={`${styles.background} flex min-h-[400px] min-w-0 flex-col rounded-xl p-3`}
//     >
//       {/* Column header */}
//       <div className="mb-4 flex items-center justify-between px-1">
//         <div className="flex items-center gap-2.5">
//           <span className={`h-2.5 w-2.5 rounded-full ${styles.indicator}`} />

//           <h2 className="text-text-primary text-sm font-bold">{title}</h2>
//         </div>

//         <span
//           className={`${styles.count} rounded-lg px-2.5 py-1 text-xs font-bold tabular-nums`}
//         >
//           {projects.length}
//         </span>
//       </div>

//       {/* Project cards */}
//       <div className="flex flex-1 flex-col gap-3">
//         {projects.length === 0 ? (
//           <p className="text-text-secondary py-8 text-center text-sm">
//             No projects here yet.
//           </p>
//         ) : (
//           projects.map((project) => (
//             <ProjectCard project={project} key={project.id} />
//           ))
//         )}
//       </div>
//     </div>
//   );
// }

function ProjectColumn({ status, projects, title, color }: ProjectColumnProps) {
  const styles = colorStyles[color];

  return (
    <section
      data-status={status}
      className={`${styles.background} flex min-h-[420px] min-w-0 flex-col rounded-xl p-3`}
    >
      {/* Column header */}
      <div className="border-border mb-4 flex items-center justify-between border-b px-1 pb-3">
        <div className="flex items-center gap-2.5">
          <span className={`h-2.5 w-2.5 rounded-full ${styles.indicator}`} />

          <h2 className="text-text-primary text-sm font-bold tracking-tight">
            {title}
          </h2>
        </div>

        <span
          className={`${styles.count} min-w-7 rounded-lg px-2.5 py-1 text-center text-xs font-bold tabular-nums`}
        >
          {projects.length}
        </span>
      </div>

      {/* Project cards */}
      <div className="flex flex-1 flex-col gap-3">
        {projects.length === 0 ? (
          <div className="border-border/70 flex flex-1 items-center justify-center rounded-lg border border-dashed">
            <p className="text-text-secondary px-3 text-center text-xs">
              No projects in this stage.
            </p>
          </div>
        ) : (
          projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))
        )}
      </div>
    </section>
  );
}

export default ProjectColumn;
