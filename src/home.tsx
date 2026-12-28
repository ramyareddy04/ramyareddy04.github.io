import { ProjectCard } from "./project.tsx";
import MY_PROJECTS from "./data.ts";

function home() {
    return (
        <>
          <p>I study CS and Math at Yale, with a focus on machine learning applications in financial markets. As a developer, researcher and innovator, I thrive in environments where I can take on complex, challenging problems.</p>
          <p>In the past, I have worked on machine learning and data science research at the Dartmouth-Hitchcock Medical Center, Chung Lab, Yale Institute for Network Science, and the Yale School of Management. I have taken full-stack development roles at Yale Computer Society, WYBCx, and the DTCC.</p>
          <p>Outside of my professional work, I enjoy baking, concerts, and creative coding ✮⋆˙</p>
          
          <h2>Highlighted Achievements</h2>
          <p>Authorship in PMLR, APHA, and Advances in Molecular Pathology</p>
          <p>$11500 awarded in research fellowships from Yale College, ELLIS Unit Amsterdam, and Dutch Research Council</p>
          <p>Selected to travel to YC AI Startup School</p>
          <p>Invited to speak by USPTO on development of machine learning integrated mobile app</p>
          
          
          <h2>Selected Work</h2>

          <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit)', 
          gap: '10px' 
          }}>
          {MY_PROJECTS.filter((project) => project.pinned).map((project) => (
              <ProjectCard key={project.id} {...project} />
          ))}
          </div>
        </>
    );
}
export default home;