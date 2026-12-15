import { useDraggable } from "@dnd-kit/react";
import type { ProjectWithClient } from "@/types/projects";
import ProjectCard from "./ProjectCard";

interface DraggableProjectCardProps {
  project: ProjectWithClient;
}

function DraggableProjectCard({ project }: DraggableProjectCardProps) {
  const { ref, isDragging } = useDraggable({
    id: project.id,
    data: {
      project,
    },
  });

  return (
    <div ref={ref} className={isDragging ? "opacity-40" : ""}>
      <ProjectCard project={project} />
    </div>
  );
}

export default DraggableProjectCard;
