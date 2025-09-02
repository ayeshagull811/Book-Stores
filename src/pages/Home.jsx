import React from "react";
import { Link } from "react-router-dom";
function Home() {
  return (
    <div className="bg-[url('https://media.istockphoto.com/id/929023224/vector/seamless-background-with-books.jpg?s=612x612&w=0&k=20&c=suJcI7JPdWMAB32Dlr3V1CPs3FCfgFkhSSuFuQN8bzw=')] bg-cover bg-center h-screen flex flex-col items-center justify-center text-white px-4">
      <h1 className="text-5xl md:text-6xl font-extrabold text-pink-300 drop-shadow-md text-center mb-12">BOOK MANAGEMENT</h1>
      <div className="flex flex-col md:flex-row gap-6">
        <Link to="/booklist">
          <button className="w-48 bg-green-100 text-green-800 rounded-xl text-lg font-semibold py-3 shadow-lg 
                     hover:bg-green-200 
                     active:-translate-y-1 active:scale-95 
                     transition duration-150 ease-in-out hover:scale-105">
             📚 Book List
          </button>
        </Link>
        <Link to="/addbookname">
          <button className="w-48 bg-blue-300 text-blue-600 hover:bg-blue-400 hover:text-blue-200 text-lg font-semibold py-3 rounded-xl shadow-lg  active:-translate-y-1 active:scale-95 
                     transition duration-150 ease-in-out hover:scale-105">
              ➕ Add Book
          </button>
        </Link>
      </div>
    </div>
  );
}
export default Home;
