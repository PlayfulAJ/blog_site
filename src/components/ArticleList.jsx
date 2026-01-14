import Article from "./Article.jsx";

export default function ArticleList({ posts }) {
  return (
    <div>
      {posts.map(post => (
        <Article key={post.id} {...post} />
      ))}
    </div>
  );
}
