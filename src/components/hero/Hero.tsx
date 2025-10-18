import { dummyPost } from "@/types/post";
import MainPost from "./MainPost";
import SidePost from "./SidePost";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[80vh] gap-8 mt-12">
      
      {/* Left column */}
      <div className="flex flex-col justify-start space-y-6 items-start">
        <MainPost post={dummyPost}/>
      </div>

      {/* Right column */}
      <div className="flex flex-col justify-start space-y-6 items-center">
        <SidePost post={dummyPost} />
        <SidePost post={dummyPost} />
      </div>
       
    </section>
  )
}
