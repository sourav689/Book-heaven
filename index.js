import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import axios from "axios";
import session from "express-session";


const app = express();
const port = 3000;

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "Read_Books",
  password: "sourav28",
  port: 5432,
});

db.connect()
  .then(() => {
    console.log("Database connected successfully!");
  })
  .catch((err) => {
    console.error("Error connecting database!", err.message);
  });

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static("public"));
app.use(session({
  secret: "my-secret",
  resave: false,
  saveUninitialized: true,
  cookie: {secure: false}
}));

// Get user_id by email
async function getuserid(Email) {
  const response = await db.query(
    "SELECT user_id FROM user_data WHERE email_id = $1",
    [Email]
  );

  if (response.rows.length === 0) return null;
  return response.rows[0].user_id;
}

async function getbookdata( book_title , user_id) {
  /*
1.TO GET get OLID, Cover ID, Author Key, Title
https://openlibrary.org/search.json?title={BOOK_TITLE}
*/
const res = await axios.get("https://openlibrary.org/search.json", {
    params:{
        title :  book_title
    },
});
 const book = res.data.docs[0];

//  console.log(book.title);
// console.log(book.cover_edition_key);
// console.log(book.cover_i);
// console.log( book.author_key);
// console.log(book.author_name);
// const coverid = book.cover_i ;
 const size = "M";
 const coverid = book.cover_i;
/** 1. Get Book Title  */
const BookTitle = book.title;
console.log(BookTitle);

/**2. Get Author Name */
const AuthorName = book.author_name[0];
console.log(AuthorName);
/** 3. get cover image of book  */
const BookCoverURL = "https://covers.openlibrary.org/b/id/"+ coverid +"-"+size+".jpg";
console.log(BookCoverURL);

/** 4. Get Author Image  */
const authors_key = book.author_key[0];
console.log(authors_key);

// const res2 = await axios.get("https://openlibrary.org/authors/"+ authors_key +".json");

// console.log(res2.data.photos[0]);

// /** Auhtor image Id */

// const Author_image_id = res2.data.photos[0];
const Author_Image_url = "https://covers.openlibrary.org/a/olid/"+authors_key+"-M.jpg"; 

//Get Book ratings , type , page , start date , finish date , notes

const Book_details = await db.query("SELECT * FROM books_details WHERE user_id = $1 AND book_name = $2 " , [user_id , book_title]);

//book notes 
console.log("Book rating");
const rating = Book_details.rows[0].rating;
console.log(rating);
const type = Book_details.rows[0].book_type;

const startdate = Book_details.rows[0].startdate;
const completedate = Book_details.rows[0].completedate;

const notes = Book_details.rows.map(entry => entry.note.trim());
const status = Book_details.rows[0].status;

const pages = Book_details.rows[0].page;


let Book = {
  BookTitle  ,
  AuthorName  ,
  BookCoverURL ,
  Author_Image_url ,
  type,
  startdate,
  completedate,
  rating,
  notes,
  status,
};
 return Book;
}


// Get full user data + books
async function getuserdata(user_id) {
  let array_of_Book = [];
  const res = await db.query("SELECT first_name FROM user_data WHERE user_id = $1 " , [user_id]);
  const firstName = res.rows[0].first_name;
  console.log(firstName);

 const res2 = await db.query("SELECT book_name from books_details WHERE user_id = $1 " , [user_id]);

 for (let index = 0; index < res2.rows.length; index++) {
  const element = res2.rows[index].book_name;
  console.log(element);

   array_of_Book.push(await getbookdata(element , user_id));
 }
console.log("The enter book details : ");
for( const element of array_of_Book){
  console.log(element);
}
return [array_of_Book , firstName];
}
//main function
async function getbookid(Book_name, user_id) {
    const book_name = Book_name.trim(); // remove spaces from start/end

    // Use ILIKE for case-insensitive and partial match
    const response = await db.query(
        `SELECT book_id, book_name FROM books_details
         WHERE user_id = $1 AND REPLACE(LOWER(book_name), ' ', '') ILIKE REPLACE(LOWER($2), ' ', '')`,
        [user_id, book_name]
    );

    if (response.rows.length === 0) {
        console.error("All book names in DB for this user:");
        const allBooks = await db.query("SELECT book_name FROM books_details WHERE user_id=$1", [user_id]);
        console.log(allBooks.rows);
        throw new Error(`Book not found with name: "${book_name}"`);
    }

    return response.rows[0].book_id;
}



//  getbookid("The old man and the sea".trim());
app.get("/", (req, res) => {
  res.render("signup.ejs");
});

app.get("/login-page", (req, res) => {
  res.render("login.ejs");
});

//  Handle login
app.post("/user-login", async (req, res) => {
  try {
    const user_Email = req.body.email;
    const user_password = req.body.password;

    console.log("User Input:", user_Email, user_password);

    const response = await db.query(
      "SELECT user_id, email_id, password FROM user_data WHERE email_id = $1",
      [user_Email]
    );

    if (response.rows.length === 0) {
      console.log("No user found with that email");
      return res.status(400).send("Invalid email or password");
    }

    const Email = response.rows[0].email_id;
    const password = response.rows[0].password;

    console.log("DB Values:", Email, password);
/**
 * const [books_details , user_name ] = await getuserdata(userId);
res.render("index.ejs", {books_details, user_name});
 */
    if (user_Email === Email && user_password === password) {
      const user_id = await getuserid(Email);
    
      req.session.user_id = user_id;
      const[books_details , user_name ] = await getuserdata(user_id);
      
      return res.render("index.ejs" , {books_details , user_name});
    } else {
      return res.status(400).send("Invalid email or password");
    }
  } catch (err) {
    console.error("Error during login:", err.mgiessage);
    res.status(500).send("Server error");
  }
});

// 🔹 Handle signup
app.post("/user-signup", async (req, res) => {
  const { firstName, lastName, email, phoneNumber, password } = req.body;
  console.log(req.body);
  try {
    await db.query(
      "INSERT INTO user_data (first_name, last_name, email_id, phone_no, password) VALUES($1, $2, $3, $4, $5)",
      [firstName, lastName, email, phoneNumber, password]
    );
    const user_id = await getuserid(email);
    const[books_details , user_name] = await getuserdata(user_id);
    res.render("index.ejs" , {books_details , user_name});
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create account. Please try again." });
    console.log(error);
  }
});


//INSERT BOOK ENTRY 
app.post("/insert-book" , async(req , res)=>{
/**
 * // Example after login success
sessionStorage.setItem("user_id", response.user_id);

// Later in any request
const userId = sessionStorage.getItem("user_id");

 */
 console.log(req.session.user_id);
 const userId = req.session.user_id;
console.log(req.body);

const booktitle = req.body.title.trim();
const author = req.body.author ;
const genre = req.body.genre;
const pages = req.body.pages;
const rating = req.body.rating;
const startDate = req.body.startDate;
const completionDate = req.body.completionDate;
const status = req.body.status;
const note = req.body.notes;

console.log(booktitle , "\n", author , "\n", genre , "\n", pages , "\n", rating , "\n", startDate , "\n", completionDate , "\n", status , "\n", note); 

try {
  const result = await db.query(
    `INSERT INTO books_details
      (book_name, user_id, note, book_type, rating, author_name, startdate, completedate, page, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
    [
      booktitle.trim(), // $1: Book title
      userId,           // $2: User ID
      note,             // $3: Notes
      genre,            // $4: Genre / book_type
      rating,           // $5: Rating
      author,           // $6: Author name
      startDate || null,// $7: Start date
      completionDate || null, // $8: Completion date
      pages,            // $9: Number of pages
      status || null    // $10: Status
    ]
  );

  console.log("Rows inserted:", result.rowCount);

  const [books_details, user_name] = await getuserdata(userId);
  res.render("index.ejs", { books_details, user_name });

} catch (error) {
  console.error("Insertion Error:", error);
  res.status(500).send("Internal server error");
}

});
 //edit 
app.post("/editbook" , async(req ,res)=>{
  const body = req.body;
  console.log(body);
 
  const title = req.body.title;

  const user_id = req.session.user_id;
  const rating = req.body.rating;
  const type = req.body.genre;
  const note = req.body.notes;
  const startDate = req.body.startdate;
 const completedate = req.body.completedate;
  const page = req.body.pages;
  const book_id = await getbookid(title.trim() , user_id);
  console.log("Data recived at edit side : ");
 console.log(rating , type , note , startDate , completedate , page , user_id , title );
  try {
    const response = await db.query("UPDATE books_details SET rating = $1 , book_type = $2 ,  startdate = $3 , completedate = $4 , page = $5 WHERE user_id = $6 AND book_id = $7 ",[rating , type ,  startDate , completedate , page , user_id , book_id ]);
     console.log("Rows affected ! ");
     console.log(response.rowCount);
    const [books_details , user_name ] = await getuserdata(user_id);
   res.render("index.ejs" , {books_details , user_name});

  } catch (error) {
    res.status(500).send("data cannot be inserted ! ");
  }

});

app.post("/deletebook" , async (req , res)=>{
const userId = req.session.user_id;
console.log(userId); 
const title = req.body.BookTitle;
console.log(title);

const book_id = await getbookid(title , userId);

try {
   const response = await db.query("DELETE FROM books_details WHERE user_id cd= $1 AND book_id = $2 " , [userId , book_id]);
   console.log(response.rowCount);
   const [books_details , user_name ] = await getuserdata(userId);
   res.render("index.ejs" , {books_details , user_name});
   

} catch (error) {
  console.error("erro while deleting data : " , error);
}


});


app.listen(port, () => {
  console.log("Server running on port", port);
});
