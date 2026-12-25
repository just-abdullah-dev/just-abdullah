import Link from "next/link";
import Btn from "@/components/utils/Btn";
import IntroVideoPlayer from "./IntroVideoPlayer";

export default function IntroBand() {
  return (
    <section id="intro-video" className="section-block !pt-8">
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="section-kicker">Intro</p>
          <h2 className="section-title">Meet me in a minute.</h2>
          <p className="section-copy mt-4">
            A short introduction to what I build, how I work, and how I can help turn an idea into a
            live product.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact">
              <Btn>Start a project</Btn>
            </Link>
            <Link href="/projects">
              <Btn variant="outline">View work</Btn>
            </Link>
          </div>
        </div>
        <IntroVideoPlayer />
      </div>
    </section>
  );
}
