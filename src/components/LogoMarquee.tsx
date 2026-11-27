import type { IconType } from 'react-icons';
import {
  SiPython,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiHuggingface,
  SiLangchain,
  SiFastapi,
  SiFlask,
  SiSpringboot,
  SiDotnet,
  SiPostgresql,
  SiRedis,
  SiMongodb,
  SiSnowflake,
  SiDocker,
  SiTerraform,
  SiGithubactions,
  SiPrometheus,
  SiOpentelemetry,
  SiCelery,
  SiPandas,
  SiApachespark,
  SiGit,
} from 'react-icons/si';
import { FaAws, FaJava } from 'react-icons/fa';
import { TbBrandAzure } from 'react-icons/tb';

const LOGOS: { Icon: IconType; label: string }[] = [
  { Icon: SiPython, label: 'Python' },
  { Icon: FaJava, label: 'Java' },
  { Icon: SiTypescript, label: 'TypeScript' },
  { Icon: SiPytorch, label: 'PyTorch' },
  { Icon: SiTensorflow, label: 'TensorFlow' },
  { Icon: SiHuggingface, label: 'Hugging Face' },
  { Icon: SiLangchain, label: 'LangChain' },
  { Icon: SiScikitlearn, label: 'scikit-learn' },
  { Icon: SiFastapi, label: 'FastAPI' },
  { Icon: SiSpringboot, label: 'Spring Boot' },
  { Icon: SiDotnet, label: 'ASP.NET Core' },
  { Icon: SiFlask, label: 'Flask' },
  { Icon: SiReact, label: 'React' },
  { Icon: SiNextdotjs, label: 'Next.js' },
  { Icon: SiPostgresql, label: 'PostgreSQL' },
  { Icon: SiRedis, label: 'Redis' },
  { Icon: SiMongodb, label: 'MongoDB' },
  { Icon: SiSnowflake, label: 'Snowflake' },
  { Icon: SiPandas, label: 'Pandas' },
  { Icon: SiApachespark, label: 'PySpark' },
  { Icon: SiCelery, label: 'Celery' },
  { Icon: FaAws, label: 'AWS' },
  { Icon: TbBrandAzure, label: 'Azure' },
  { Icon: SiDocker, label: 'Docker' },
  { Icon: SiTerraform, label: 'Terraform' },
  { Icon: SiGithubactions, label: 'GitHub Actions' },
  { Icon: SiOpentelemetry, label: 'OpenTelemetry' },
  { Icon: SiPrometheus, label: 'Prometheus' },
  { Icon: SiGit, label: 'Git' },
];

/**
 * Infinite horizontal marquee of tech logos. The track is duplicated so the
 * -50% translate loops seamlessly. Logos are greyscale, brightening on hover.
 * Pauses on hover and respects reduced-motion.
 */
export default function LogoMarquee() {
  return (
    <div
      className="group relative overflow-hidden py-4"
      aria-label="Technologies I use"
      style={{
        maskImage:
          'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <div className="flex w-max animate-marquee gap-12 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[...LOGOS, ...LOGOS].map(({ Icon, label }, i) => (
          <div
            key={`${label}-${i}`}
            className="flex shrink-0 items-center gap-2 text-slate-400 transition-colors duration-300 hover:text-accent-500 dark:text-slate-500 dark:hover:text-accent-400"
            title={label}
          >
            <Icon className="h-7 w-7" />
            <span className="text-sm font-medium whitespace-nowrap">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
