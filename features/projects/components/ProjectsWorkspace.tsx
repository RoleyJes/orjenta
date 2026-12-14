"use client";

import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";

import type { ProjectView } from "@/types/projects";
import ProjectsBoard from "./ProjectsBoard";
import ProjectsList from "./ProjectsList";

function ProjectsWorkspace() {
  const [view, setView] = useState<ProjectView>("board");

  return (
    <section className="mb-30 space-y-5">
      {/* View switcher */}
      <div className="flex items-center justify-end">
        <div
          role="group"
          aria-label="Project view"
          className="border-border bg-card flex items-center gap-1 rounded-lg border p-1"
        >
          <button
            type="button"
            onClick={() => setView("board")}
            aria-pressed={view === "board"}
            className={`flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              view === "board"
                ? "bg-brand text-white"
                : "text-text-secondary hover:bg-brand-subtle"
            }`}
          >
            <LayoutGrid size={16} />
            Board
          </button>

          <button
            type="button"
            onClick={() => setView("list")}
            aria-pressed={view === "list"}
            className={`flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              view === "list"
                ? "bg-brand text-white"
                : "text-text-secondary hover:bg-brand-subtle"
            }`}
          >
            <List size={16} />
            List
          </button>
        </div>
      </div>

      {/* Active view */}
      {view === "board" ? <ProjectsBoard /> : <ProjectsList />}
    </section>
  );
}

export default ProjectsWorkspace;
