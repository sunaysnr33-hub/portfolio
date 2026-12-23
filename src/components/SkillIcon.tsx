import {
  Binary,
  Boxes,
  Code2,
  Cpu,
  Database,
  Layers,
  Network,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import { FaCss3Alt, FaHtml5, FaJava } from "react-icons/fa6";
import {
  SiC,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGooglecolab,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
} from "react-icons/si";

type SkillIconProps = {
  iconKey: string;
  className?: string;
};

export function SkillIcon({ iconKey, className = "w-6 h-6" }: SkillIconProps) {
  switch (iconKey) {
    case "java":
      return <FaJava className={className} />;
    case "c":
      return <SiC className={className} />;
    case "javascript":
      return <SiJavascript className={className} />;
    case "python":
      return <SiPython className={className} />;
    case "sql":
      return <Database className={className} strokeWidth={2.4} />;
    case "react":
      return <SiReact className={className} />;
    case "nextjs":
      return <SiNextdotjs className={className} />;
    case "express":
      return <SiExpress className={className} />;
    case "html":
      return <FaHtml5 className={className} />;
    case "css":
      return <FaCss3Alt className={className} />;
    case "nodejs":
      return <SiNodedotjs className={className} />;
    case "fastapi":
      return <SiFastapi className={className} />;
    case "restapi":
      return <Webhook className={className} strokeWidth={2.4} />;
    case "postgresql":
      return <SiPostgresql className={className} />;
    case "mysql":
      return <SiMysql className={className} />;
    case "mongodb":
      return <SiMongodb className={className} />;
    case "git":
      return <SiGit className={className} />;
    case "github":
      return <SiGithub className={className} />;
    case "vscode":
      return <Code2 className={className} strokeWidth={2.4} />;
    case "colab":
      return <SiGooglecolab className={className} />;
    case "dsa":
      return <Binary className={className} strokeWidth={2.4} />;
    case "oop":
      return <Boxes className={className} strokeWidth={2.4} />;
    case "dbms":
      return <Layers className={className} strokeWidth={2.4} />;
    case "os":
      return <Cpu className={className} strokeWidth={2.4} />;
    case "cn":
      return <Network className={className} strokeWidth={2.4} />;
    case "security":
      return <ShieldCheck className={className} strokeWidth={2.4} />;
    default:
      return <Code2 className={className} strokeWidth={2.4} />;
  }
}
