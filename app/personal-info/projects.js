import harvestScreenshot from "@/public/images/Harvest-Assistant.png";

export const projectsInfo = {
  title: "Projects",
  projects: [
    {
      id: 1,
      name: "Harvest Assistant",
      description:
        "Harvest Assistant helps farmers and agricultural workers coordinate farm jobs and communicate about the work.",
      workflow: [
        "Farmers and agricultural workers connect.",
        "They communicate about the work that needs to be done.",
        "They coordinate and manage farm jobs.",
      ],
      image: harvestScreenshot,
      technologies: ["Next.js", "React", "MongoDB", "Express.js"],
    },
  ],
};
