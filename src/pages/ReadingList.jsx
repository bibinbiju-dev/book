import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { removeBook, clearBooks } from "../features/bookSlice.js";

function ReadingList() {
  const dispatch = useDispatch();

  const readingList = useSelector((state) => state.books.readingList);

  const [search, setSearch] = useState("");

  // filter saved books by title
  const filteredBooks = readingList.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-widest px-3 py-2 rounded-full mb-4">
                Your collection
              </span>

              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
                My Reading List
              </h1>

              <p className="text-gray-500 mt-3">
                Keep track of the books you want to read.
              </p>
            </div>

            {/* clear all Button */}
            <button
              onClick={() => dispatch(clearBooks())}
              disabled={readingList.length === 0}
              className="px-5 py-3 bg-red-50 text-red-600 font-semibold rounded-xl hover:bg-red-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Clear All Books
            </button>
          </div>

          {/* Book Count */}
          <div className="mt-8 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center ">
              <img src="book.png" alt="" />
              {/* <svg */}
              {/*   xmlns="http://www.w3.org/2000/svg" */}
              {/*   width="24" */}
              {/*   height="24" */}
              {/*   viewBox="0 0 24 24" */}
              {/*   fill="none" */}
              {/*   stroke="currentColor" */}
              {/*   strokeWidth="2" */}
              {/*   strokeLinecap="round" */}
              {/*   strokeLinejoin="round" */}
              {/* > */}
              {/*   <path d="M12 7v14" /> */}
              {/*   <path d="M3 18V5a2 2 0 0 1 2-2h4a3 3 0 0 1 3 3 3 3 0 0 1 3-3h4a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1h-5a3 3 0 0 0-3 2 3 3 0 0 0-3-2H4a1 1 0 0 1-1-1Z" /> */}
              {/* </svg> */}
            </div>

            <div>
              <p className="text-2xl font-bold text-gray-900">
                {readingList.length}
              </p>
              <p className="text-sm text-gray-500">
                Saved {readingList.length === 1 ? "Book" : "Books"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reading list */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        {/* search */}
        <div className="mb-8 max-w-xl">
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your saved books..."
              className="w-full pl-12 pr-5 py-4 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>
        </div>

        {/* Empty Reading List */}
        {readingList.length === 0 && (
          <div className="bg-white border border-dashed border-gray-300 rounded-2xl py-20 text-center">
            <div className="text-6xl mb-5">📚</div>

            <h2 className="text-xl font-bold text-gray-900">
              Your reading list is empty
            </h2>

            <p className="text-gray-500 mt-2">
              Discover some books and add them to your collection.
            </p>
          </div>
        )}

        {/* No Search Results */}
        {readingList.length > 0 && filteredBooks.length === 0 && (
          <div className="bg-white rounded-2xl py-16 text-center border border-gray-200">
            <div className="text-4xl mb-4">🔍</div>

            <h2 className="text-lg font-bold text-gray-900">No books found</h2>

            <p className="text-gray-500 mt-2">
              Try searching with another book title.
            </p>
          </div>
        )}

        {/* Books Grid */}
        {filteredBooks.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            {filteredBooks.map((book) => {
              const coverUrl = book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : null;

              return (
                <div
                  key={book.key}
                  className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Book Cover */}
                  <div className="h-64 bg-gray-100 flex items-center justify-center p-5">
                    {coverUrl ? (
                      <img
                        src={coverUrl}
                        alt={book.title}
                        className="h-full max-w-full object-contain shadow-md rounded-md group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-gray-400">
                        <span className="text-4xl">📖</span>
                        <span className="text-sm">No cover available</span>
                      </div>
                    )}
                  </div>

                  {/* Book Details */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900 line-clamp-2 min-h-14">
                      {book.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-2 line-clamp-1">
                      {book.author_name?.join(", ") || "Unknown Author"}
                    </p>

                    {/* Remove Button */}
                    <button
                      onClick={() => dispatch(removeBook(book.key))}
                      className="w-full mt-5 py-3 bg-red-50 text-red-600 rounded-xl text-sm font-semibold hover:bg-red-100 active:scale-95 transition"
                    >
                      Remove from List
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default ReadingList;
