import { ProjectCard } from "./project.tsx";
import MY_PROJECTS from "./data.ts";

const SORTED_PROJECTS = [...MY_PROJECTS].sort((projectA, projectB) => projectA.title.localeCompare(projectB.title));

function allWork() {
    return (
      <>
        <p>Due to certain workplace polices, I am not permitted to share some of the code publicly. I'm happy to speak more about my work in interviews.</p>
        <p>Projects are updated as I work on them.</p>
        <h2>All Work</h2>

        <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit)', 
        gap: '10px' 
        }}>
        {SORTED_PROJECTS.map((project) => (
            <ProjectCard key={project.id} {...project} />
        ))}
        </div>
      </>
    );
}
export default allWork;