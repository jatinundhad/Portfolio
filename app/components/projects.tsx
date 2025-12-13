"use client";
import {
  ALL_PROJECTS,
  PROJECT_ID,
  ProjectCardProps,
} from "@/constants/constants";
import Section from "@/UI/section";
import { Github, Link } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

function ProjectCard({ project }: { project: ProjectCardProps }) {
  const [clicked, setClicked] = useState<boolean>(false);
  return (
    <div className="m-2 cursor-pointer active:scale-98 rounded-sm group relative w-[350px] h-[400px] md:w-[400px] md:h-[500px] overflow-hidden">
      {/* IMAGE */}
      <Image
        src={project.image}
        alt={project.image}
        fill
        className={`transition-all rounded-sm duration-500 group-hover:opacity-10 ${
          clicked ? "opacity-10" : "opacity-90"
        }`}
      />

      {/* TITLE BEFORE HOVER */}
      <h3
        className={`group-hover:hidden ${
          clicked && "hidden"
        } absolute bottom-3 text-center left-3 text-light font-semibold drop-shadow-lg z-10`}
      >
        {project.title}
      </h3>

      {/* HOVER CONTENT WRAPPER (ANIMATED) */}
      <div
        className={`
      absolute inset-0 p-3 text-light group-hover:overflow-y-auto
      pointer-events-none transparent-scrollbar ${clicked && "overflow-y-auto"}
    `}
      >
        <div
          className={`
        opacity-0
        group-hover:opacity-100 group-hover:translate-y-0
        transition-all duration-500 ease-out
        pointer-events-auto .transparent-scrollbar ${
          clicked ? "opacity-100 translate-y-0" : "translate-y-10"
        }
      `}
        >
          {/* Title */}
          <h3
            className="font-semibold mb-2"
            onClick={() => setClicked(!clicked)}
          >
            {project.title}
          </h3>

          {/* Links */}
          <div className="w-full flex gap-3 mb-3">
            {project.github ? (
              <a className="" href={project.github} target="_blank">
                <Github />
              </a>
            ) : null}
            {project.demo ? (
              <a className="" href={project.demo} target="_blank">
                <Link />
              </a>
            ) : null}
          </div>

          {/* DESCRIPTION (scrollable) */}
          <p
            className="text-white text-sm"
            onClick={() => setClicked(!clicked)}
          >
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <Section
      overridePaddings={true}
      id={PROJECT_ID}
      theme="dark"
      className="w-full py-6 bg-bg-dark"
    >
      <div className="px-[23px] md:px-[135px]">
        <h5 className="text-dark-accent font-bold uppercase my-3 text-center">
          PORTFOLIO
        </h5>
        <h2 className="text-light font-extrabold text-center mb-4">Projects</h2>
      </div>
      <div className="p-2 w-full flex justify-around flex-wrap overflow-y-hidden">
        {ALL_PROJECTS.map((project, index) => {
          return <ProjectCard project={project} key={index} />;
        })}
      </div>
    </Section>
  );
}
