import type { Post } from "../../types/post"

interface MainPostProps {
  post: Post
}

export default function MainPost({ post }: MainPostProps) {
  return (
    <div className="px-0 flex flex-col bg-white rounded-2xl overflow-hidden">
      <img
        src={post.imageUrl}
        alt={post.title}
        className="w-full h-80 md:h-120 object-cover rounded-2xl"
      />

        <div className="px-0 py-3 flex items-center justify-between text-gray-500 text-sm">
            <span className="font-mono text-purple-600 text-xs font-bold flex items-center">
                {post.author}
                <span className="w-1 h-1 bg-purple-600 rounded-full mx-1"></span>
                {post.date}
            </span>
        </div>

      <div className="px-0 pb-4">
        <h2 className="text-sm font-mono font-bold text-gray-900 mb-2">{post.title}</h2>
        <p className="text-sm font-mono text-gray-500 text-base">{post.description}</p>
      </div>

      <div className="px-0 pb-0 flex flex-wrap gap-2">
        {post.tags.map((tag, idx) => (
          <span
            key={idx}
            className="font-mono bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
