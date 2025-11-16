import Button from "components/Button";
import links from "data/links";
import React, { useEffect, useState } from "react";
import { FaDev, FaClock } from "react-icons/fa";
import { Article, Section } from "types/Sections";
import { formatDateString, getSectionHeading, openURLInNewTab } from "utils";

const Blog: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const articleIds = new Set<string>(); // Set to track unique article IDs

  const fetchArticles = async (page: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/devto?username=dnyaneshwarshekade&page=${page}`);
      if (!response.ok) {
        throw new Error("Failed to fetch articles");
      }
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      // Filter out duplicates
      const newArticles = data.filter((article: Article) => {
        if (!articleIds.has(article.id.toString())) {
          articleIds.add(article.id.toString());
          return true; // Keep the article
        }
        return false; // Filter out the duplicate
      });

      setArticles((prevArticles) => [...prevArticles, ...newArticles]); // Append unique articles
    } catch (error) {
      console.error(error);
      setError("Error fetching articles from Dev.to. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles(page); // Fetch articles for the current page
  }, [page]);

  const loadMoreArticles = () => {
    if (articles.length <= 6) {
      setPage((prevPage) => prevPage + 1); // Fetch more if we don't have enough
    } else {
      setShowAll(true); // Just show all if we already have more than 6
    }
  };

  const handleArticleClick = (e: React.MouseEvent, articleUrl: string) => {
    e.preventDefault();
    window.open(articleUrl, "_blank", "noopener,noreferrer");
  };

  const getDescription = (description: string) => {
    const words = description.split(" ");
    if (words.length > 20) {
      const truncated = words.slice(0, 20).join(" ") + "...";
      return (
        <p className="prose prose-sm md:prose-base prose-neutral dark:prose-invert">
          {truncated}
        </p>
      );
    }
    return (
      <p className="prose prose-sm md:prose-base prose-neutral dark:prose-invert">
        {description}
      </p>
    );
  };

  // Estimate reading time based on word count (average reading speed: 200 words/minute)
  const getReadingTime = (description: string, title: string) => {
    const wordCount = (description + " " + title).split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / 200);
    return readingTime < 1 ? 1 : readingTime;
  };

  // Skeleton loader for articles
  const ArticleSkeleton = () => (
    <>
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div key={item} className="flex flex-col gap-4 p-4 border rounded-lg shadow-sm bg-gray-50 dark:bg-gray-800 animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
          <div className="space-y-2">
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-4/6"></div>
          </div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mt-2"></div>
        </div>
      ))}
    </>
  );

  // Display only 6 articles initially, or all if showAll is true
  const displayedArticles = showAll ? articles : articles.slice(0, 6);

  return (
    <div id={Section.Blog} className="p-4 md:p-6">
      <div className="mb-8">
        {getSectionHeading(Section.Blog)}
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Check out my latest articles and thoughts on technology, development, and more.
        </p>
      </div>

      {error && (
        <div className="p-4 mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading && page === 1 ? (
          <ArticleSkeleton />
        ) : (
          displayedArticles.map((article) => (
            <div 
              key={article.id} 
              className="group flex flex-col gap-4 p-6 border-2 dark:border-gray-700 rounded-2xl shadow-lg 
                        bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 backdrop-blur-sm 
                        transition-all duration-300 hover:shadow-2xl hover:shadow-orange-200/50 dark:hover:shadow-orange-900/30
                        hover:border-orange-400 dark:hover:border-orange-600 hover:-translate-y-1
                        relative overflow-hidden"
            >
              {/* Decorative gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-blue-500/0 group-hover:from-orange-500/5 group-hover:to-blue-500/5 transition-all duration-300 pointer-events-none"></div>
              <a
                href={article.url}
                onClick={(e) => handleArticleClick(e, article.url)}
                className="flex flex-col relative z-10"
              >
                <h4 className="text-xl md:text-2xl font-bold group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors duration-200 mb-3 line-clamp-2">
                  {article.title}
                </h4>
                
                <div className="flex items-center justify-between mb-3 text-xs md:text-sm">
                  <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full font-medium">
                    {formatDateString(article.published_at)}
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-full font-semibold">
                    <FaClock size={12} />
                    {getReadingTime(article.description, article.title)} min
                  </span>
                </div>
                
                <div className="mt-2 mb-4 min-h-[60px]">
                  {getDescription(article.description)}
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg text-xs font-bold shadow-md">
                    ❤️ {article.public_reactions_count} Reactions
                  </span>
                </div>
              </a>

              {article.tag_list.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2 relative z-10">
                  {article.tag_list.slice(0, 3).map((tag) => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 text-xs font-semibold bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
                    >
                      #{tag}
                    </span>
                  ))}
                  {article.tag_list.length > 3 && (
                    <span className="px-3 py-1 text-xs font-semibold bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full">
                      +{article.tag_list.length - 3}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {loading && page > 1 && (
        <div className="flex justify-center my-8">
          <div className="w-8 h-8 border-t-2 border-orange-500 rounded-full animate-spin"></div>
        </div>
      )}

      {!loading && articles.length > 0 && (
        <div className="flex flex-col items-center mt-10 space-y-6">
          {(!showAll && articles.length > 6) || articles.length === 6 ? (
            <Button 
              className="px-6 py-2.5 text-orange-500 dark:text-orange-400 border border-orange-500 dark:border-orange-400 hover:text-white hover:bg-orange-500 dark:hover:bg-orange-400 dark:hover:text-gray-900 rounded-full shadow-sm hover:shadow-md transition-all duration-300" 
              onClick={loadMoreArticles}
            >
              {articles.length > 6 ? "Show All Articles" : "Load More Articles"}
            </Button>
          ) : (
            articles.length > 6 && (
              <Button 
                className="px-6 py-2.5 text-orange-500 dark:text-orange-400 border border-orange-500 dark:border-orange-400 hover:text-white hover:bg-orange-500 dark:hover:bg-orange-400 dark:hover:text-gray-900 rounded-full shadow-sm hover:shadow-md transition-all duration-300" 
                onClick={() => setShowAll(false)}
              >
                Show Less
              </Button>
            )
          )}

          <Button 
            icon={FaDev} 
            className="px-6 py-2.5 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-700 dark:hover:text-gray-100 rounded-full shadow-sm transition-all duration-300" 
            onClick={() => openURLInNewTab(links.dev)}
          >
            View All Articles on DEV
          </Button>
        </div>
      )}
    </div>
  );
};

export default Blog;
