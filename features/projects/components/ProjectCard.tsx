// import { CalendarDays, Clock3 } from "lucide-react";
// import type { Project } from "@/types/projects";

// interface ProjectCardProps {
//   project: Project;
// }

// function formatDate(date: string | null) {
//   if (!date) return null;

//   return new Intl.DateTimeFormat("en-NG", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   }).format(new Date(`${date}T00:00:00`));
// }

// function ProjectCard({ project }: ProjectCardProps) {
//   const startDate = formatDate(project.start_date);
//   const dueDate = formatDate(project.due_date);

//   return (
//     <article className="group border-border bg-card space-y-4 rounded-xl border p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
//       {/* Project title and description */}
//       <div className="space-y-2">
//         <h3 className="text-text-primary group-hover:text-brand text-sm leading-5 font-semibold transition-colors">
//           {project.name}
//         </h3>

//         {project.description && (
//           <p className="text-text-secondary line-clamp-2 text-xs leading-5">
//             {project.description}
//           </p>
//         )}
//       </div>

//       {/* Project dates */}
//       {(startDate || dueDate) && (
//         <div className="border-border space-y-2 border-t pt-3">
//           {startDate && (
//             <div className="text-text-secondary flex items-center gap-2 text-xs">
//               <CalendarDays size={14} className="shrink-0" />
//               <span className="font-medium">Started:</span>
//               <span>{startDate}</span>
//             </div>
//           )}

//           {dueDate && (
//             <div className="text-text-secondary flex items-center gap-2 text-xs">
//               <Clock3 size={14} className="shrink-0" />
//               <span className="font-medium">Due:</span>
//               <span>{dueDate}</span>
//             </div>
//           )}
//         </div>
//       )}
//     </article>
//   );
// }

// export default ProjectCard;

import { AlertCircle, CalendarDays, Clock3 } from "lucide-react";
import type { Project } from "@/types/projects";

interface ProjectCardProps {
  project: Project;
}

function formatDate(date: string | null) {
  if (!date) return null;

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function ProjectCard({ project }: ProjectCardProps) {
  const startDate = formatDate(project.start_date);
  const dueDate = formatDate(project.due_date);

  const isOverdue =
    !!project.due_date &&
    project.due_date < getTodayDate() &&
    project.status !== "completed" &&
    project.status !== "cancelled";

  return (
    <article className="group border-border bg-card space-y-4 rounded-xl border p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Project title and description */}
      <div className="space-y-2">
        <h3 className="text-text-primary group-hover:text-brand line-clamp-2 text-sm leading-5 font-semibold transition-colors">
          {project.name}
        </h3>

        {project.description && (
          <p className="text-text-secondary line-clamp-2 text-xs leading-5">
            {project.description}
          </p>
        )}
      </div>

      {/* Overdue indicator */}
      {isOverdue && (
        <div className="text-danger flex items-center gap-1.5 text-xs font-medium">
          <AlertCircle size={14} />
          Overdue
        </div>
      )}

      {/* Project dates */}
      {(startDate || dueDate) && (
        <div className="border-border space-y-2.5 border-t pt-3">
          {startDate && (
            <div className="flex items-center gap-2 text-xs">
              <CalendarDays
                size={14}
                className="text-text-secondary shrink-0"
              />
              <span className="text-text-secondary">Started</span>
              <span className="text-text-primary ml-auto font-medium">
                {startDate}
              </span>
            </div>
          )}

          {dueDate && (
            <div className="flex items-center gap-2 text-xs">
              <Clock3
                size={14}
                className={
                  isOverdue
                    ? "text-danger shrink-0"
                    : "text-text-secondary shrink-0"
                }
              />
              <span className="text-text-secondary">Due</span>
              <span
                className={`ml-auto font-medium ${
                  isOverdue ? "text-danger" : "text-text-primary"
                }`}
              >
                {dueDate}
              </span>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default ProjectCard;
