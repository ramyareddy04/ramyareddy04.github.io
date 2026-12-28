"use client"

import React from "react"

interface Project {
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
  return (
    <div className="project-card">
      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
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
        
      </div>
    </div>
);
};