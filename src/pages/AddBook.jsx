import React, { useEffect, useState, useRef, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Bookscontext from "../context/BookContext";
function AddBook() {
  const { books, setBooks } = useContext(Bookscontext);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [description, setDescription] = useState("");
  const [pageCount, setPageCount] = useState("");
  const [genre, setGenre] = useState("");``
  const [bookList, setBookList] = useState([]);
  const id = books.length + 1;
  const [newData, setNewData] = useState({
    id: "",
    title: "",
    author: "",
    description: "",
    pageCount: "",
    genre: "",
    coverImage: "",
  });
  console.log("title name", title);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("genre: ", genre);
    console.log("name: ", title);
    console.log("author: ", author);
    console.log("description: ", description);
    console.log("page: ", pageCount);
    console.log("genre: ", genre);
    console.log("coverImage: ", coverImage);

    console.log("data: ", { title, author, description, pageCount, genre, id });

    setBooks([
      ...books,
      { title, author, description, pageCount, genre, id, coverImage },
    ]);

    navigate("/booklist");
  };
  return (
    <div className="bg-[url('https://media.istockphoto.com/id/929023224/vector/seamless-background-with-books.jpg?s=612x612&w=0&k=20&c=suJcI7JPdWMAB32Dlr3V1CPs3FCfgFkhSSuFuQN8bzw=')] bg-cover bg-center min-h-screen p-8 transition">
      <div className="bg-white/60 rounded-xl p-6 max-w-3xl mx-auto shadow-lg ">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Add new book name
        </h1>

        <div className="flex flex-col">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="title"
              placeholder="Title"
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              className="w-full p-3 rounded border border-gray-300 "
            />
            <input
              name="author"
              placeholder="Author"
              onChange={(e) => setAuthor(e.target.value)}
              value={author}
              className="w-full p-3 rounded border border-gray-300 "
            />
            <input
              type="url"
              name="coverImage"
              placeholder="Cover Image URL"
              onChange={(e) => setCoverImage(e.target.value)}
              value={coverImage}
              className="w-full p-3 rounded border border-gray-300 "
            />
            <textarea
              name="description"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 rounded border border-gray-300 "
            />
            <input
              name="pageCount"
              type="number"
              placeholder="Page Count"
              value={pageCount}
              onChange={(e) => setPageCount(e.target.value)}
              className="w-full p-3 rounded border border-gray-300 "
            />
            <input
              name="genre"
              placeholder="Genre"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full p-3 rounded border border-gray-300 "
            />
            <button
              name="submit"
              className="w-full bg-blue-300 text-blue-600 py-3 rounded hover:bg-blue-400 transition"
            >
              Add Book
            </button>
          </form>
          <div className="mt-6 text-center">
            <Link to="/booklist">
              <button className="w-full text-pink-600 py-3 rounded bg-pink-300 hover:bg-pink-400 transition">
                Back
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
export default AddBook;
