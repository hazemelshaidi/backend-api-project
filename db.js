import mysql2 from 'mysql2/promise'
let db = undefined
export  function connection() {
  try {
    if(db) return db
    
     db = mysql2.createPool({
    host:"127.0.0.1",
    user:"root",
    password: '',
    database: 'test1',
    waitForConnections: true,
    queueLimit: 0,
    connectionLimit: 10


});

return db
} catch (error) {
   if(error){
    console.log(error.message??error);
    
   } 
}
}