import { Router } from 'react-router-dom';
import './App.css';
import { Route,Routes } from 'react-router-dom';
import Home from './pages/Home';
import BooksData from "./data/BookData.json"
import Book from './components/Book';
import Bookscontext from './context/BookContext';
import BookLists from './pages/BooksLists';
import AddBook from './pages/AddBook';
import { useEffect, useState } from 'react';


function App() {
  const [books ,setBooks]=useState([])
 

  useEffect(()=>{
    setBooks(BooksData)
  },[])
  return (
 <div className="App">
  
    <Bookscontext.Provider value={{books, setBooks}}>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/booklist' element={<BookLists/>}/>
      <Route path='/book/:id' element={<Book/>}/>
      <Route path='/addbookname' element={<AddBook/>}/>
     </Routes>   
    </Bookscontext.Provider>
  
  </div>
  );
}

export default App;
