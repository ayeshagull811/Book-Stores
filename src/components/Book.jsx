import React, { useContext } from "react";
import Bookscontext from "../context/BookContext";
import { useParams, Link } from "react-router-dom";

function Book() {
  const { books } = useContext(Bookscontext);
  const { id } = useParams();

  const bookslist = books.find((element) => element.id == id);

  return (
    <div className="bg-[url('https://media.istockphoto.com/id/929023224/vector/seamless-background-with-books.jpg?s=612x612&w=0&k=20&c=suJcI7JPdWMAB32Dlr3V1CPs3FCfgFkhSSuFuQN8bzw=')] bg-cover bg-center min-h-screen p-8">
      <div className="bg-white/70 rounded-xl p-6 max-w-3xl mx-auto shadow-lg">
        <div className="flex justify-center">
          <img src={bookslist.coverImage} alt="" className="w-40 h-40" />
        </div>
        <div className="flex justify-between flex-col ">
          <p className="mx-60 p-3 w-64">
            <b>ID:</b>
            {bookslist.id}
          </p>
          <p className="mx-60 p-3 w-64">
            <b>TITLE:</b>
            {bookslist.title}
          </p>
          <p className="mx-60 p-3 w-64">
            <b>AUTHOR:</b>
            {bookslist.author}
          </p>
          <p className="mx-60 p-3 w-64">
            <b>DESCRIPTION:</b>
            {bookslist.description}
          </p>
          <p className="mx-60 p-3 w-64">
            <b>PAGECOUNT:</b>
            {bookslist.pageCount}
          </p>
          <p className="mx-60 p-3 w-64">
            <b>GENRE:</b>
            {bookslist.genre}
          </p>
        </div>
        <Link to="/booklist">
          <button className="w-full text-pink-600 py-3 rounded bg-pink-300 hover:bg-pink-400 transition">
            Back
          </button>
        </Link>
      </div>
    </div>
  );
}
export default Book;
