import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import 'katex/dist/katex.min.css';
import { formatDate } from '@/lib/formatDate'

type BlogProps = {
  id: string;
  date: string; // in "YYYY-MM-DD" format
  title: string;
  subtitle?: string;
  cover?: string;
}

export default function Blog({ id, date, title, subtitle, cover }: BlogProps) {

  return (
    <div className="flex flex-col w-full max-w-245 px-3 sm:px-8 md:px-15 group hover:bg-accent/5 focus-within:bg-accent/5 dark:hover:bg-gray-800 dark:focus-within:bg-gray-800 transition-colors py-4 sm:py-5 px-auto">
      <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-4">
        {/* left side */}
        <a key={id} href={`/update/${id}`} className="w-full sm:w-160 flex flex-col justify-between" >
          <div>
            <div className="heading-font text-xl relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-accent dark:after:bg-current after:transition-transform after:duration-300 after:ease-out group-hover:after:scale-x-100 group-focus-within:after:scale-x-100 motion-reduce:after:transition-none sm:text-[1.45rem] font-medium leading-[1.15] tracking-[-0.015em]">{title}</div>
            {subtitle && (
              <div className="text-muted dark:text-gray-400 heading-font mt-1.5 text-base sm:text-lg leading-relaxed">
                <ReactMarkdown
                  remarkPlugins={[remarkMath]}
                  rehypePlugins={[rehypeKatex]}
                  components={{
                    p: ({ children }) => <span>{children}</span>
                  }}>
                  {subtitle}
                </ReactMarkdown>
              </div>
            )}
          </div>
          {/* date goes to the bottom */}
          <div className="text-muted dark:text-gray-500 text-xs sm:text-sm mt-2 sm:mt-0">
            {formatDate(date)}
          </div>
        </a>

        {/* right side */}
        {cover && (
          <div className="w-full sm:w-[190px] sm:h-[130px] overflow-hidden rounded-md shrink-0">
            <Image
              src={cover}
              alt="cover image"
              width={190}
              height={130}
              className="w-full h-auto sm:h-full object-cover object-center"
            />
          </div>
        )}
      </div>
    </div>
  )
}
