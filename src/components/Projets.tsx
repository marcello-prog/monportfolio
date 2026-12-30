import Title from "./Title";

import img1 from "../assets/projects/1.png";
import img2 from "../assets/projects/2.png";
import img3 from "../assets/projects/3.png";
import img4 from "../assets/projects/4.png";
import img5 from "../assets/projects/5.png";
import img6 from "../assets/projects/6.png";
import { Github, Video } from "lucide-react";
import type { Language } from "../lib/translations";
import { translations } from "../lib/translations";

const projects = [
  {
    id: 1,
    title: "Gestionnaire de tâches",
    description: {
      fr: "Application pour créer, organiser et suivre ses tâches. On crée des listes, on fixe des échéances et on filtre par priorité. Les données sont enregistrées par une API Node.js.",
      en: "App to create, organize and track tasks. You create lists, set due dates and filter by priority. Data is saved by a Node.js API.",
    },
    technologies: ["React", "Node.js", "Tailwind CSS"],
    demoLink: "https://trello.com",
    repoLink: "https://github.com/",
    image: img1,
  },
  {
    id: 2,
    title: "Plateforme E-commerce",
    description: {
      fr: "Boutique en ligne avec catalogue, panier et paiement. Le catalogue et les commandes sont gérés avec Prisma et une base de données.",
      en: "Online shop with catalog, cart and payment. The catalog and the orders are managed with Prisma and a database.",
    },
    technologies: ["Next.js", "TypeScript", "Prisma"],
    demoLink: "https://www.shopify.com",
    repoLink: "https://github.com/",
    image: img2,
  },
  {
    id: 3,
    title: "Portfolio interactif",
    description: {
      fr: "Mon portfolio personnel : présentation, projets et formulaire de contact. L'interface est animée, légère et adaptée au mobile.",
      en: "My personal portfolio: introduction, projects and contact form. The interface has smooth motion, is light and works on mobile.",
    },
    technologies: ["HTML", "CSS", "JavaScript"],
    demoLink: "https://brittanychiang.com",
    repoLink: "https://github.com/",
    image: img3,
  },
  {
    id: 4,
    title: "Application de Chat en temps réel",
    description: {
      fr: "Messagerie instantanée avec plusieurs salons. Les messages arrivent en temps réel grâce à Socket.io, avec un serveur Express.",
      en: "Instant messaging with several rooms. Messages arrive in real time with Socket.io, using an Express server.",
    },
    technologies: ["React", "Socket.io", "Express.js"],
    demoLink: "https://discord.com",
    repoLink: "https://github.com/",
    image: img4,
  },
  {
    id: 5,
    title: "Système de réservation de salles",
    description: {
      fr: "Outil pour réserver des salles de réunion. On voit les créneaux libres, on réserve en quelques clics et on reçoit une confirmation. Les réservations sont stockées dans MongoDB.",
      en: "Tool to book meeting rooms. You see the free time slots, book in a few clicks and get a confirmation. The bookings are stored in MongoDB.",
    },
    technologies: ["Next.js", "MongoDB", "Chakra UI"],
    demoLink: "https://calendly.com",
    repoLink: "https://github.com/",
    image: img5,
  },
  {
    id: 6,
    title: "Analyseur de sentiment",
    description: {
      fr: "Outil qui lit un texte et indique s'il est positif, négatif ou neutre. L'analyse repose sur NLTK et une petite API Flask.",
      en: "Tool that reads a text and says if it is positive, negative or neutral. The analysis uses NLTK and a small Flask API.",
    },
    technologies: ["Python", "Flask", "NLTK"],
    demoLink: "https://www.sentiment140.com",
    repoLink: "https://github.com/",
    image: img6,
  },
];

const Projets = ({ language }: { language: Language }) => {
  const t = translations[language];

  return (
    <div className="mt-20 pt-10" id="Projects">
      <Title title={t["projects.title"]} />
      <div className="grid md:grid-cols-3 gap-4 " data-aos="fade-up"
     data-aos-anchor-placement="top-center">
        {projects.map((projects) => (
          <div
            key={projects.id}
            className="bg-base-300 p-5 h-fit rounded-xl shadow-md"
          >
            <img
              className="rounded-xl w-full h-56 object-cover"
              src={projects.image}
              alt={projects.title}
            />
            <div>
              <h1 className="p-4 font-bold">{projects.title}</h1>
              <p>{projects.description[language]}</p>
            </div>

            <div className="flex flex-wrap gap-2 my-2 ">
              {projects.technologies.map((tech, index) => (
                <span
                  className="badge badge-warning badge-sm text-black rounded-lg px-2 py-1 mt-4 gap-2"
                  key={index}
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex">
              <a className="btn btn-warning bg-warning text-black" href={projects.demoLink} target="_blank" rel="noopener noreferrer">{t["projects.demo"]} <Video className="w-4"/>
              </a>
              <a className="btn btn-base-100 rounded-xl " href={projects.repoLink}>
                <Github className="w-4 h-4"/>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projets;
