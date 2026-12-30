
import { use } from 'react'
import PostCard from '../../components/PostCard'
import PostsGrid from '../../components/PostsGrid'
import SearchInput from '../../components/SearchInput'
import { fetchPosts, type Post } from '../../services/api'

const postPromise = fetchPosts()

const numberFormatter = new Intl.NumberFormat('pt-BR', {
  maximumFractionDigits: 2,
})

function formatDuration(totalSeconds: number): string {
  const seconds = Math.floor(totalSeconds)
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60

  return [hours, minutes, remainingSeconds]
    .map((value) => String(value).padStart(2, '0'))
    .join(':')
}

function formatActivity(type: Post['type']): string {
  return type === 'running' ? 'Corrida' : 'Caminhada'
}

function Feed() {

    const posts: Post[] = use(postPromise)

  return (
    <>
      <SearchInput placeholder="O que você procura?" />
      <PostsGrid>
        {posts.map((post) => (
          <PostCard
            key={post.id}
            time={formatDuration(post.durationSeconds)}
            activity={formatActivity(post.type)}
            distance={`${numberFormatter.format(post.distanceMeters / 1000)} km`}
            calories={`${numberFormatter.format(post.calories)} kcal`}
            heartRate={`${numberFormatter.format(post.heartRateBpm)} bpm`}
            author={post.author.name}
            avatarSrc={post.author.avatar || "https://i.pravatar.cc/96?img=68"}
            likes={post.likesCount}
            comments={post.commentsCount}
            description={post.description}
          />
        ))}
      </PostsGrid>
    </>
  )
}

export default Feed
