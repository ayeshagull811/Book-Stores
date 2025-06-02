import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import Bookscontext from "../context/BookContext";

function BookDetails({ Data }) {
  const location = useLocation();
  // const{books ,setBooks}=useContext(Bookscontext)

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-md p-4 flex flex-col items-center gap-2  hover:scale-105">
      <p className="text-lg font-semibold text-gray-800">{Data.title}</p>
      <Link to={`/book/${Data.id}`}>
        <img
          src={Data.coverImage}
          alt={`Cover of ${Data.title}`}
          className="w-36 h-36 rounded-md border border-gray-300 shadow-sm hover:opacity-90   hover:scale-105 duration-200"
        />
      </Link>
      <p className="text-sm text-gray-600 italic">{Data.author}</p>
    </div>
  );
}
export default BookDetails;
