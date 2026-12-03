import { useState } from "react";
import { searchBooks } from "../api/api";
import BookCard from "../components/BookCard";

function Home() {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    try {
      setLoading(true);
      setError("");

      const data = await searchBooks(search);

      setBooks(data);
    } catch (error) {
      setError("Unable to fetch books. Please try again.");
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
          <div className="max-w-2xl">
            <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-widest px-3 py-2 rounded-full mb-5">
              Discover your next read
            </span>

            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
              Find books that
              <span className="text-indigo-600"> inspire you.</span>
            </h1>

            <p className="text-gray-500 text-base md:text-lg mt-5 leading-relaxed">
              Explore thousands of books, discover new authors, and build your
              own personal reading collection.
            </p>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mt-9 flex flex-col sm:flex-row gap-3 max-w-2xl"
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by book title or author..."
              className="flex-1 px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />

            <button
              type="submit"
              disabled={loading || !search.trim()}
              className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Searching..." : "Search Books"}
            </button>
          </form>
        </div>
      </section>

      {/* search results */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {books.length > 0 ? "Search Results" : "Explore Books"}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {books.length > 0
                ? `${books.length} books found`
                : "Search for your favourite books to get started."}
            </p>
          </div>
        </div>

        {/* loading */}
        {loading && (
          <div className="flex justify-center py-16">
            <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          </div>
        )}

        {/* error */}
        {!loading && error && (
          <div className="bg-red-50 text-red-600 p-5 rounded-xl text-center">
            {error}
          </div>
        )}

        {/* empty state */}
        {!loading && !error && books.length === 0 && (
          <div className="bg-white border border-dashed border-gray-300 rounded-2xl py-16 text-center">
            <div className="text-5xl mb-4">📚</div>

            <h3 className="text-lg font-bold text-gray-800">
              Your next favourite book awaits
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Enter a title or author in the search bar above.
            </p>
          </div>
        )}

        {/* Books */}
        {!loading && !error && books.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            {books.map((book) => (
              <BookCard key={book.key} book={book} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
