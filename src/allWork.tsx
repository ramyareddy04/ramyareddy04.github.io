import { useEffect, useState, useRef } from "react";
import { Project, ProjectCard } from "./project.tsx";
import MY_PROJECTS from "./data.ts";

const SORTED_PROJECTS = [...MY_PROJECTS].sort((projectA, projectB) => projectA.title.localeCompare(projectB.title));
const PROJECT_TAGS = Array.from(new Set(SORTED_PROJECTS.map((project) => project.tags).flat())).sort((tagA, tagB) => tagA.localeCompare(tagB));

interface SearchInputProps {
    value: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    inputRef: React.RefObject<HTMLInputElement>;
    placeholder?: string;
}

const SearchInput: React.FC<SearchInputProps> = ({
    value,
    onChange,
    onKeyDown, 
    inputRef,
    placeholder = "Search Projects",
}) => {
    return (
        <input
            type="text"
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            ref={inputRef}
            placeholder={placeholder}
        />
    );
};


function allWork() {
    const [ query, setQuery ] = useState("");
    const [ tagList, setTagList ] = useState<string[]>(PROJECT_TAGS);
    const [ tagIndex, setTagIndex ] = useState<number>(-1);
    const [ searchResults, setSearchResults ] = useState<Project[]>(SORTED_PROJECTS);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(event.target.value);
        setTagIndex(-1);
        setTagList(
          PROJECT_TAGS.filter((tag) => tag.toLowerCase().includes(event.target.value.toLowerCase()))
        );
        setSearchResults(SORTED_PROJECTS);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "ArrowUp") {
        const nextIndex = tagIndex <= 0 ? tagList.length - 1 : tagIndex - 1;
        setTagIndex(nextIndex);
        setQuery(tagList[nextIndex]);
      } else if (event.key === "ArrowDown") {
        const nextIndex = tagIndex === tagList.length - 1? 0 : tagIndex + 1;
        setTagIndex(nextIndex);
        setQuery(tagList[nextIndex]);
      } else if (event.key === "Enter") {
        if (tagIndex !== -1) {
          const selectedTag = tagList[tagIndex];
          setQuery(selectedTag);
          setTagIndex(-1);
          setTagList([]);
          setSearchResults(
            SORTED_PROJECTS.filter((project) =>
                project.tags.some((tag) => tag.toLowerCase() === selectedTag.toLowerCase())
            )
          );
        }
      }
    };

    const handleTagClick = (selectedTag) => {
      setQuery(selectedTag);
      setTagIndex(-1);
      setTagList([]);
      setSearchResults(
        SORTED_PROJECTS.filter((project) =>
            project.tags.some((tag) => tag.toLowerCase() === selectedTag.toLowerCase())
        )
      );
    };
    return (
      <>
        <p>Due to certain workplace polices, I am not permitted to share some of the code publicly. I'm happy to speak more about my work in interviews.</p>
        <p>Projects are updated as I work on them.</p>
        

        {/* <h2>All Work</h2> */}
        <div className="search-bar">
          <SearchInput value={query} onChange={handleQueryChange} onKeyDown={handleKeyDown} inputRef={inputRef} placeholder="Search Projects by Skill" />
          <div className="search-list">
            {tagList.length > 0 && (
              tagList.map((tag, index) => (
                <div className="search-tag" tabindex="0" key={tag} id={`tag-${index}`} onClick={() => handleTagClick(tag)}>
                  <p>{tag}</p>
                </div>
              ))
            )}
          </div>
        </div>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit)', 
          gap: '10px' 
          }}>
          {searchResults.map((project) => (
              <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </>
    );
}
export default allWork;

