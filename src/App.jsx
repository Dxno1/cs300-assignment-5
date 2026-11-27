
import "./styles.css";
import {
  Routes,
  Route,
  NavLink,
  Navigate,
  useParams,
  useSearchParams
} from "react-router";
import { useState } from "react";
import useBooks from "./useBooks.js";

function Navigation() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <NavLink to="/books">
          All Books
        </NavLink>
        {" | "}
        <NavLink to="/search?q=robot">
          Search
        </NavLink>
      </nav>
    </header>
  );
}

function BooksPage() {
  const { status, books, error, retry } = useBooks();

  if (status === "loading") {
    return <main><h1>Book Catalog</h1><p role="status">Loading books...</p></main>;
  }

  if (status === "error") {
    return (
      <main>
        <h1>Book Catalog</h1>
        <p role="alert">Error: {error}</p>
        <button onClick={retry}>Retry</button>
      </main>
    );
  }

  if (status === "empty") {
    return <main><h1>Book Catalog</h1><p>No books are available.</p></main>;
  }

  return (
    <main>
      <h1>Book Catalog</h1>
      <p>{books.length} books available.</p>

      <section aria-label="Book collection">
        {books.map((book) => (
          <article key={book.id}>
            <h2>
              <NavLink to={`/books/${book.id}`}>
                {book.title}
              </NavLink>
            </h2>
            <p>Creator: {book.creator}</p>
            <p>Category: {book.category}</p>
            <p>Reading time: {book.minutes} minutes</p>
            <p>{book.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

function SearchPage() {
  const { status, books, error, retry } = useBooks();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [input, setInput] = useState(query);

  const results = books.filter((book) => {
    const text = `${book.title} ${book.creator} ${book.category}`.toLowerCase();
    return text.includes(query.toLowerCase());
  });

  function handleSubmit(event) {
    event.preventDefault();
    setSearchParams({ q: input });
  }

  return (
    <main>
      <h1>Search Books</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="book-search">Search by title, creator, or category</label>
        <input
          id="book-search"
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {status === "loading" && <p role="status">Loading books...</p>}

      {status === "error" && (
        <>
          <p role="alert">{error}</p>
          <button onClick={retry}>Retry</button>
        </>
      )}

      {status === "empty" && <p>No books are available.</p>}

      {status === "success" && (
        <section aria-label="Search results">
          <h2>Results for "{query}"</h2>
          {results.length === 0 ? (
            <p>No matching books found.</p>
          ) : (
            results.map((book) => (
              <article key={book.id}>
                <h2>
                  <NavLink to={`/books/${book.id}`}>
                    {book.title}
                  </NavLink>
                </h2>
                <p>Creator: {book.creator}</p>
                <p>{book.description}</p>
              </article>
            ))
          )}
        </section>
      )}
    </main>
  );
}

function BookDetailPage() {
  const { id } = useParams();
  const { status, books, error, retry } = useBooks();

  if (status === "loading") {
    return <main><h1>Book Details</h1><p role="status">Loading book...</p></main>;
  }

  if (status === "error") {
    return (
      <main>
        <h1>Book Details</h1>
        <p role="alert">{error}</p>
        <button onClick={retry}>Retry</button>
      </main>
    );
  }

  if (status === "empty") {
    return <main><h1>No books available</h1></main>;
  }

  const book = books.find((item) => item.id === id);

  if (!book) {
    return (
      <main>
        <h1>Book Not Found</h1>
        <p>No book matches the ID "{id}".</p>
        <NavLink to="/books">Return to All Books</NavLink>
      </main>
    );
  }

  return (
    <main>
      <h1>{book.title}</h1>
      <p>Creator: {book.creator}</p>
      <p>Category: {book.category}</p>
      <p>Reading time: {book.minutes} minutes</p>
      <p>{book.description}</p>
      <NavLink to="/books">Back to All Books</NavLink>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main>
      <h1>Page Not Found</h1>
      <p>The page you requested does not exist.</p>
      <NavLink to="/books">Return to All Books</NavLink>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Navigation />

      <Routes>
        <Route path="/" element={<Navigate to="/books" replace />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/books/:id" element={<BookDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
