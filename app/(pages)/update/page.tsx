import { geologica } from "@/ui/fonts";
import { getSortedPostsData } from "@/lib/posts";
import Blog from "@/components/Blog";

export default async function Update() {
  const allPostsData = await getSortedPostsData();

  return (
    <div>
      <div className={`${geologica.className} flex flex-col font-semibold text-[40px] sm:text-[60px] md:text-[80px] lg:text-[100px]`}>
        UPDATES
      </div>
      <div className="">
        <div className="flex flex-col items-center divide-y divide-rule dark:divide-gray-700">
          {allPostsData.map(({ id, date, title, subtitle, cover }: { id: string; date: string; title: string; subtitle: string; cover: string;}) => (
            <Blog key={id} id={id} date={date} title={title} subtitle={subtitle} cover={cover} />
          ))}
        </div>
      </div>
    </div>
  );
}
