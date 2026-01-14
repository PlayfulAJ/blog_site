import Header from "./components/Header.jsx";
import About from "./components/About.jsx";
import ArticleList from "./components/ArticleList.jsx";
import blogPosts from "./blog.js";

function App() {
  const author = { name: "AJ", bio: "Coding and blogging is cool" };

  return (
    <div>
      <Header title="My Fun Blog" />
      <About {...author} />
      <ArticleList posts={blogPosts} />
    </div>
  );
}

export default App;
