'use client'
import { geologica } from "@/ui/fonts";
import Sidenote from "@/components/Sidenote";
import { TypeAnimation } from "react-type-animation";
import { CustomLink } from "@/components/Links";
import Socials from "@/components/Socials";
export default function Home() {
  return (
    <div className="max-w-3xl">
      {/* Name Section */}
      <div className={`${geologica.className} flex flex-col font-semibold text-[min(14vw,55px)] sm:text-[60px] md:text-[80px] lg:text-[100px]`}>
        <div>
          <TypeAnimation
            preRenderFirstString={true}
            sequence={[
              1000,
              'STEPHANIE', // initially rendered starting point
              3000,
              'SUNI',
              1000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>
        <div className="text-[#897873] dark:text-gray-400 -translate-y-6 sm:-translate-y-10 md:-translate-y-15 flex flex-row gap-2 sm:gap-3 md:gap-5">
          <div>YAO</div>
          <div className="text-[#897873] dark:text-gray-400">:&#41;</div>
        </div>
      </div>

      <div className="w-full min-w-0 text-[16px] sm:text-[18px] md:text-[20px]">
        <div>
          <p>Hi! I'm Stephanie, currently a sophomore at the University of California, Berkeley, interested in math, computer science, and physics. Thanks for stopping by!</p>

            <ul className="list-disc list-inside mt-4 space-y-1">
              Besides academic interests, I also enjoy
              <li>listening to music of diverse genre <CustomLink href="https://forms.gle/kpRzsb7AGki6TLdJ6">(give me music recs!)</CustomLink></li>
              <li>making/contributing to <CustomLink href="https://github.com/suniyao/Overleaf-LaTeX-Suite">lil</CustomLink> <CustomLink href="https://github.com/ly05010419/MacNativeGames">interesting</CustomLink> <CustomLink href="https://github.com/suniyao/obsidian-graphene">projects</CustomLink> </li>
              <li className="relative">playing random songs on the piano with my <Sidenote note="(never perfect 😔)">relative pitch</Sidenote></li>
              <li><CustomLink href={"/update"}>randomly updating</CustomLink> on recent life</li>
              <li><s>tweaking on very detailed non-important things</s></li>
              <li>badminton</li>
            </ul>
        </div>
        <div className="mt-6 sm:mt-10">
          <Socials />
        </div>
      </div>
    </div>
  );
}
