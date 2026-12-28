import { ProjectCard } from "./project.tsx";
import MY_PROJECTS from "./data.ts";

function allWork() {
    return (
      <>
        <h2>All Work</h2>

        <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit)', 
        gap: '10px' 
        }}>
        {MY_PROJECTS.map((project) => (
            <ProjectCard key={project.id} {...project} />
        ))}
        </div>
      </>
    );
}
export default allWork;