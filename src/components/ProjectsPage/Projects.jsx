import { projects } from "@/constants/data";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";

function projectNumber(index) {
  return String(index + 1).padStart(2, "0");
}

function ProjectHeading({ index, title, titleClass, aside }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <h3 className={titleClass}>
        <span className="mr-2 text-ink-faint">{projectNumber(index)}</span>
        {title}
      </h3>
      {aside ? (
        <p className="shrink-0 pt-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">
          {aside}
        </p>
      ) : null}
    </div>
  );
}

function ProjectMeta({ item, index, titleClass, summaryClass = "", keywordClass = "mt-4" }) {
  return (
    <>
      <ProjectHeading
        index={index}
        title={item.title}
        titleClass={titleClass}
        aside={item.startedOn}
      />
      <p className="mt-2 text-sm font-medium text-signal">{item.tagline}</p>
      <p className={`mt-3 text-sm leading-6 text-ink-muted md:text-base ${summaryClass}`.trim()}>
        {item.summary || item.tagline}
      </p>
      <div className={`${keywordClass} flex flex-wrap gap-2`}>
        {item.keywords.slice(0, 4).map((keyword) => (
          <span
            key={keyword}
            className="rounded-full border border-ink/10 bg-white px-3 py-1 text-[11px] text-ink-muted"
          >
            {keyword}
          </span>
        ))}
      </div>
    </>
  );
}

function ProjectPreview({ item, index }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={item.images[0]}
          alt={`${item.title} preview`}
          width={720}
          height={450}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          priority={index < 2}
        />
        <span className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full bg-ink text-white opacity-0 transition group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </div>
  );
}

function ProjectRow({ item, index }) {
  return (
    <Reveal delay={Math.min(index * 0.05, 0.2)}>
      <Link
        href={`/projects/${item.slug}`}
        className="group grid gap-5 border-b border-ink/10 py-8 transition md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-10 md:py-10"
      >
        <div className="order-2 md:order-1">
          <ProjectMeta
            item={item}
            index={index}
            titleClass="font-display text-2xl font-semibold tracking-[-0.03em] text-ink transition group-hover:text-signal md:text-3xl"
            summaryClass="max-w-xl"
          />
        </div>
        <div className="order-1 md:order-2">
          <ProjectPreview item={item} index={index} />
        </div>
      </Link>
    </Reveal>
  );
}

function ProjectTile({ item, index }) {
  return (
    <Reveal className="h-full" delay={Math.min(index * 0.05, 0.2)}>
      <Link
        href={`/projects/${item.slug}`}
        className="group flex h-full flex-col border-b border-ink/10 pb-8 md:border-b-0 md:pb-0"
      >
        <ProjectPreview item={item} index={index} />
        <div className="flex flex-1 flex-col pt-5">
          <ProjectMeta
            item={item}
            index={index}
            titleClass="font-display text-2xl font-semibold tracking-[-0.03em] text-ink transition group-hover:text-signal"
            keywordClass="mt-auto pt-4"
          />
        </div>
      </Link>
    </Reveal>
  );
}

function AllProjectsTile({ previews, index, total }) {
  return (
    <Reveal className="h-full" delay={Math.min(index * 0.05, 0.2)}>
      <Link
        href="/projects"
        className="group flex h-full flex-col border-b border-ink/10 pb-8 md:border-b-0 md:pb-0"
      >
        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
          <div className="relative aspect-[16/10] overflow-hidden">
            <div className="grid h-full grid-cols-2 grid-rows-2 gap-px bg-ink/10">
              {previews.map((preview) => (
                <div key={preview.src} className="relative overflow-hidden bg-stone">
                  <Image
                    src={preview.src}
                    alt={`${preview.title} preview`}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>
            <span className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full bg-ink text-white opacity-0 transition group-hover:opacity-100">
              <ArrowUpRight size={18} />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col pt-5">
          <ProjectHeading
            index={index}
            title="All projects"
            titleClass="font-display text-2xl font-semibold tracking-[-0.03em] text-ink transition group-hover:text-signal"
            aside={`${total} projects`}
          />
          <p className="mt-2 text-sm font-medium text-signal">The full project archive</p>
          <p className="mt-3 text-sm leading-6 text-ink-muted md:text-base">
            Production platforms, client products, and smaller builds kept in one place.
          </p>
          <div className="mt-auto pt-4">
            <span className="actionBtn-outline w-fit">
              View all projects <ArrowUpRight className="ml-2 size-4" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function Projects({ showMoreBtn = true, limit, columns = 1 }) {
  const featured = projects.filter((p) => p.featured !== false && p.indexable !== false);
  const list = showMoreBtn
    ? (limit ? featured.slice(0, limit) : featured.slice(0, 6))
    : projects.filter((p) => p.indexable !== false);

  const experiments = showMoreBtn
    ? []
    : projects.filter((p) => p.indexable === false);

  const archiveProjects = projects.filter((p) => p.indexable !== false);
  const showArchiveCard = showMoreBtn && columns === 2;
  const archivePreviewSlugs = ["sehat-ai", "aban-edu", "dynam-galaxy", "activus"];
  const archivePreviews = showArchiveCard
    ? archivePreviewSlugs
        .map((slug) => archiveProjects.find((item) => item.slug === slug))
        .filter(Boolean)
        .map((item) => ({
          src: item.images[0],
          title: item.title,
        }))
    : [];
  const archiveTotal = archiveProjects.length;

  return (
    <section id="projects" className="section-block">
      <Reveal>
        <div className="mb-4">
          <p className="section-kicker">{showMoreBtn ? "Selected work" : "Project archive"}</p>
          <h2 className="section-title">
            {showMoreBtn ? "Built for real use." : "All engineered projects."}
          </h2>
          <p className="section-copy mt-4">
            {showMoreBtn
              ? "Flagship product work across logistics, healthtech, SaaS, and AI — designed to ship and scale."
              : "A curated archive of production platforms, client products, and product experiments."}
          </p>
        </div>
      </Reveal>

      {columns === 2 ? (
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-8 md:gap-y-12">
          {list.map((item, index) => (
            <ProjectTile key={item.slug} item={item} index={index} />
          ))}
          {showArchiveCard ? (
            <AllProjectsTile previews={archivePreviews} index={list.length} total={archiveTotal} />
          ) : null}
        </div>
      ) : (
        <div className="mt-4 border-t border-ink/10">
          {list.map((item, index) => (
            <ProjectRow key={item.slug} item={item} index={index} />
          ))}
        </div>
      )}

      {showMoreBtn && !showArchiveCard ? (
        <div className="mt-8">
          <Link href="/projects" className="actionBtn-outline">
            View all projects <ArrowUpRight className="ml-2 size-4" />
          </Link>
        </div>
      ) : null}

      {experiments.length > 0 ? (
        <div className="mt-16">
          <p className="section-kicker">Experiments</p>
          <p className="section-copy mb-6">
            Smaller builds kept for reference — listed here, not prioritized for search.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {experiments.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/projects/${item.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink transition hover:border-signal/30"
                >
                  <span>{item.title}</span>
                  <ArrowUpRight size={16} className="text-ink-faint" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
