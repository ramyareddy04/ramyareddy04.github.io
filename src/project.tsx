"use client"

import { useState } from "react";

export interface Project {
    id: number
    title: string
    description: string
    tags: string[]
    codeUrl?: string
    paperUrl?: string
    pinned: boolean
}

export const ProjectCard: React.FC<Project> = ({
    id,
    title,
    description,
    tags = [],
    codeUrl,
    paperUrl,
    pinned
}) =>  {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  return (
    <div className="project-card">
      <div className="project-content">
        <h3 className="project-title">{title}</h3>

        {isExpanded && (
          <p className="project-description">{description}</p>
        )}
        <div className="project-tags">
          {
            tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))
          }
        </div>

        <div className="project-links">
          {codeUrl && (
            <a href={codeUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {paperUrl && (
            <a href={paperUrl} target="_blank" rel="noopener noreferrer">
              Paper
            </a>
          )}
        </div>


        <button type="button" onClick={() => setIsExpanded((prev) => !prev)} aria-expanded={isExpanded}>
          {isExpanded ? "Show Less" : "Show More"}
        </button>
        
      </div>
    </div>
);
};