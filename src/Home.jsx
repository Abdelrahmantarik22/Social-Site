import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getPosts } from './APIs/getPosts'
import Loading from './Loading'
import Posts from './component/Posts'
import { Helmet } from 'react-helmet';

export default function Home() {
  
    const QueryClient = useQueryClient()
 const {isLoading,isError,error, data} = useQuery({ queryKey: ['Posts'], queryFn:getPosts })
if (isLoading) 
 return <Loading></Loading>

if (isError) {
 return <h2>{error.message}</h2>
}

  return (
    <> 
     <Helmet>
      <title>Home </title>
      <meta name="description" content="Welcome to the home page of My Website." />
    </Helmet>
    {
      data?.posts.map((post)=><Posts key={post.id} post={post}></Posts>)
    }
    </>
  )
}
