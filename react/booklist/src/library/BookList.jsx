import { useState } from "react";
import styles from "./booklist.module.css";
import mockData from "./mockData";
import { useEffect } from "react";

const BookList = () => {

	const [books, setBooks] = useState([]);
	const [newBookTitle, setNewBookTitle] = useState("");
	const [searchText, setSearchText] = useState("");

	const deleteBook=(id)=>{
		const filteredBooks = books.filter((book)=>((book.id != id)));
		setBooks(filteredBooks);
	}

	const addBook=(event)=>{
		event.preventDefault();

		const title = newBookTitle.trim();

		if(title == "") {
			return
		}

		const newBook = {
			id: crypto.randomUUID(),
			title: title,
		};

		setBooks((currentBooks)=> [...currentBooks, newBook]);
		setNewBookTitle("");
	}

	const visbileBooks = books.filter((book) => 
		book.title.toLowerCase().includes(searchText.toLowerCase())
	);

	useEffect(()=>{
		const fetchBooks =async ()=>{
		try {
			const response = await mockData();
			console.log(response.books);
			setBooks(response.books);
		} catch (error) {
			console.log(error);
		}
	}
	fetchBooks();
	}, [])

    return (
        <div className={styles.wrapper}>
	    <header>
	    	<div className={styles.pageBanner}>
	    		<h1 className={styles.title}> Book Collections</h1>
          <p>Books</p>

          <form 
		  	className={styles.searchBooks}
		  	onSubmit={(event) => event.preventDefault()}
		  >
            <input 
				type="text" placeholder="Search books..." 
				value={searchText}
				onChange={(event) => setSearchText(event.target.value)}
			/>
          </form>

	    	</div>
	    </header>
	    <div className={styles.bookList}>
	    	<h2 className={styles.title}>Books to Read</h2>
	    	<ul>
				{
					visbileBooks.map(({id, title})=>(
					<li key={id}>
						<span className={styles.name}>{title}</span>
						<span onClick={()=> deleteBook(id)} className={styles.delete}>delete</span>
					</li>
					))
				}
	    	</ul>
	    </div>
	    <form className={styles.addBook} onSubmit={addBook}>
	    	<input 
				type="text" 
				placeholder="Add a book..." 
				value={newBookTitle}
				onChange={(event)=> setNewBookTitle(event.target.value)}
			/>
	    	<button type="submit">Add</button>
	    </form>

    </div>
    )
};

export default BookList