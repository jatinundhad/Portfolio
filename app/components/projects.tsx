"use client";

import {
  ALL_PROJECTS,
  PROJECT_ID,
  ProjectCardProps,
} from "@/constants/constants";
import { Github, Link } from "lucide-react";
import Image from "next/image";

function ProjectCard({ project }: { project: ProjectCardProps }) {
  return (
    <div className="m-2 rounded-sm group relative w-[300px] h-[400px] md:w-[400px] md:h-[500px]">
      <Image
        src={project.image}
        alt={project.image}
        fill
        className="transition-all rounded-sm duration-400 opacity-90 group-hover:opacity-7"
      />
      <h3 className="group-hover:hidden absolute bottom-3 text-center left-3 text-light font-semibold drop-shadow-lg z-10">
        {project.title}
      </h3>
      <div className="hidden absolute group-hover:block w-full text-light p-3 h-full overflow-y-auto">
        <h3 className="font-semibold ">{project.title}</h3>
        <div className="w-full flex gap-3 mb-3">
          {project.github ? (
            <a className="" href={project.github}>
              <Github />
            </a>
          ) : null}
          {project.demo ? (
            <a className="" href={project.demo}>
              <Link />
            </a>
          ) : null}
        </div>
        <p className="text-white text-sm">{project.description}</p>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id={PROJECT_ID} className="w-full py-6 bg-bg-dark">
      <div className="px-[23px] md:px-[135px]">
        <h5 className="text-light-accent">PORTFOLIO</h5>
        <h2 className="text-light font-extrabold">Projects</h2>
      </div>
      <div className="p-2 w-full flex justify-around flex-wrap overflow-y-hidden">
        {ALL_PROJECTS.map((project, index) => {
          return <ProjectCard project={project} key={index} />;
        })}
      </div>
    </section>
  );
}
