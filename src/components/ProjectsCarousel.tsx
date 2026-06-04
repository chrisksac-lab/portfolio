import { useCallback, useRef } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Project {
  id: number;
  title: string;
  image: string;
  category: string;
  description: string;
  tech: string[];
  slug: string;
}

interface ProjectsCarouselProps {
  projects: Project[];
}

export default function ProjectsCarousel({
  projects,
}: ProjectsCarouselProps) {
  const autoplay = useRef(
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      slidesToScroll: 1,
    },
    [autoplay.current]
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <div className="relative">

      {/* Previous */}
      <button
        onClick={scrollPrev}
        className="
          absolute
          left-0
          top-1/2
          z-20
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-slate-200
          bg-white
          p-3
          shadow-lg
          transition
          hover:scale-105
          dark:border-slate-700
          dark:bg-slate-900
        "
      >
        <ChevronLeft size={20} />
      </button>

      {/* Next */}
      <button
        onClick={scrollNext}
        className="
          absolute
          right-0
          top-1/2
          z-20
          translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-slate-200
          bg-white
          p-3
          shadow-lg
          transition
          hover:scale-105
          dark:border-slate-700
          dark:bg-slate-900
        "
      >
        <ChevronRight size={20} />
      </button>

      <div
        ref={emblaRef}
        className="overflow-hidden"
      >
        <div className="flex">

          {projects.map((project) => (
            <div
              key={project.id}
              className="
                min-w-0
                flex-[0_0_100%]
                px-3

                md:flex-[0_0_50%]

                xl:flex-[0_0_33.333%]
              "
            >
              <article
                className="
                  group
                  h-full
                  overflow-hidden
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:shadow-xl

                  dark:border-white/10
                  dark:bg-white/[0.02]
                "
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="
                      h-full
                      w-full
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-105
                    "
                  />
                </div>

                <div className="p-6">

                  <p className="mb-2 text-xs uppercase tracking-widest text-teal-600 dark:text-teal-400">
                    {project.category}
                  </p>

                  <h3 className="mb-3 text-2xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mb-5 text-slate-600 dark:text-slate-400">
                    {project.description}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="
                          rounded-md
                          border
                          border-slate-200
                          px-2.5
                          py-1
                          text-xs

                          dark:border-white/10
                        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    target="_blank"
                    to={project.slug}
                    className="
                      inline-flex
                      items-center
                      gap-2
                      font-medium
                      text-teal-600
                      transition
                      hover:gap-3

                      dark:text-teal-400
                    "
                  >
                    View Project →
                  </Link>

                </div>
              </article>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}