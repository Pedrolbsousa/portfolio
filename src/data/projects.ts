import type { Project } from "@/app/types/project";

export const featuredProject: Project = {
  slug: "k2p",
  title: "K2P — Controle de acesso",
  category: "Projeto em destaque",
  description: "Sistema web de controle de acesso condominial. Reúne cadastros de moradores, unidades e registros da portaria em uma interface.",
  technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  details: [
    { title: "Problema", text: "Centralizar registros de entrada, saída e autorização que antes ficavam dispersos." },
    { title: "Fluxos do sistema", text: "Cadastro de moradores e unidades, registro de visitantes e consulta ao histórico de acessos." },
  ],
};

export const projects: Project[] = [
  {
    slug: "kenzie-hub",
    title: "Kenzie Hub",
    category: "Projeto acadêmico · Front-end",
    description: "Aplicação web para criar perfis de desenvolvedor e gerenciar as tecnologias em aprendizagem.",
    technologies: ["React", "JavaScript", "APIs REST"],
    liveUrl: "https://react-entrega-s2-formulario-de-cadastro-pedrolbsousa.vercel.app/",
    githubUrl: "https://github.com/Kenzie-Academy-Brasil-Developers/react-entrega-s2-formulario-de-cadastro-Pedrolbsousa",
  },
  {
    slug: "gdash",
    title: "GDASH 2025",
    category: "Desafio técnico · Full stack",
    description: "Desafio técnico com uma arquitetura para coletar, processar e visualizar dados meteorológicos. A solução organiza os serviços com Docker e usa filas para trocar mensagens.",
    technologies: ["React", "NestJS", "Python", "Go", "RabbitMQ", "MongoDB", "Docker"],
    githubUrl: "https://github.com/Pedrolbsousa/gdash-2025",
  },
];
