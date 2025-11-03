import { useQuery } from "@tanstack/react-query";
import api from "../../apis/api";
import type { Article } from "@/types/types";

export default function HomePage() {
  const { isPending, error, data } = useQuery({
    queryKey: ["articleData"],
    queryFn: () =>
      fetch(`${api.BASE_API_URL}/article`).then((res) => res.json()),
  });

  if (isPending) return "Loading...";

  if (error) return "error.. " + error.message;

  const articleData: Article[] = data;

  return (
    <main className=" px-28 py-11 space-y-20">
      <section className="w-full">
        {/*  bg-[url(./public/stone.jpg)]  */}
        <div
          className="relative rounded-xl h-32 
                bg-[url(./public/squid4.png)] 
                 bg-cover bg-no-repeat   w-full 
                text-white font-bold flex justify-evenly items-center overflow-auto"
        >
          <div className="absolute inset-0 bg-black/50" />
          <h1 className="text-3xl relative">
            Inspire your <span className="text-blue-400">curiosity</span> and
            broaden your <span className="text-orange-300">perspective.</span>
          </h1>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Recent Articles</h2>
        <section className="grid grid-cols-[auto_auto] gap-x-10 border-t pt-4">
          <section className="grid grid-cols-1 gap-5">
            {articleData.map((article, idx) => {
              if (idx == 0) {
                return (
                  <div
                    className="border-b grid grid-cols-[1fr_auto] min-w-full"
                    key={idx}
                  >
                    <div className="grid grid-rows-[0.5fr_1fr_auto] gap-y-2.5">
                      <h1 className="text-5xl font-bold">{article.title}</h1>
                      <p className="font-medium text-xl">{article.content}</p>
                      <span className="text-md font-bold text-ring/90">
                        11 min read
                      </span>
                    </div>

                    <div className="p-5">
                      <img
                        src="https://cdn.mos.cms.futurecdn.net/cc6XkMoLidzDm7cdahPdqh.jpg"
                        alt="minecraft-pig"
                        className="rounded w-52 h-52"
                      />
                    </div>
                  </div>
                );
              }

              return (
                <div
                  className="border-b grid grid-cols-[1fr_auto] min-w-full"
                  key={idx}
                >
                  <div className="grid grid-rows-[0.5fr_1fr_auto] gap-y-2.5">
                    <h1 className="text-xl font-bold ">{article.title}</h1>
                    <p className="font-medium ">{article.content}</p>
                    <span className="font-bold text-ring/90 text-sm">
                      11 min read
                    </span>
                  </div>

                  <div className="p-5">
                    <img
                      src="https://cdn.mos.cms.futurecdn.net/cc6XkMoLidzDm7cdahPdqh.jpg"
                      alt="minecraft-pig"
                      className="rounded w-24 h-24"
                    />
                  </div>
                </div>
              );
            })}
          </section>

          <section className=" w-full">
            <h1 className="text-xl font-bold mb-5">Most Popular</h1>
            <section className="grid grid-cols-1 gap-5">
              {articleData.slice(0, 5).map((article, idx) => (
                <div key={idx} className="grid grid-cols-[auto_1fr] w-[250px]">
                  <img
                    src="https://cdn.mos.cms.futurecdn.net/cc6XkMoLidzDm7cdahPdqh.jpg"
                    alt="minecraft-pig"
                    className="rounded w-12 h-12"
                  />

                  <h2 className=" pl-2">{article.title}</h2>
                </div>
              ))}
            </section>
          </section>
        </section>
      </section>
    </main>
  );
}
