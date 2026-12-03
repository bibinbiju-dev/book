import { useDispatch, useSelector } from "react-redux";
import { addBook } from "../features/bookSlice.js";

function BookCard({ book }) {
  const dispatch = useDispatch();

  const readingList = useSelector((state) => state.books.readingList);

  const isSaved = readingList.some((item) => item.key === book.key);

  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M-M.jpg`
    : null;

  return (
    <div className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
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

        <p className="text-xs text-gray-400 mt-2">
          First published: {book.first_publish_year || "Unknown"}
        </p>

        {/* Action Button */}
        <button
          onClick={() => dispatch(addBook(book))}
          disabled={isSaved}
          className={`w-full mt-5 py-3 rounded-xl text-sm font-semibold transition-colors ${
            isSaved
              ? "bg-green-50 text-green-700 cursor-not-allowed"
              : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95"
          }`}
        >
          {isSaved ? "✓ Added to Reading List" : "+ Add to Reading List"}
        </button>
      </div>
    </div>
  );
}

export default BookCard;
