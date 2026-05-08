# Simple CRUD API Project

এই প্রজেক্টটি তৈরি করা হয়েছে :contentReference[oaicite:0]{index=0} এবং :contentReference[oaicite:1]{index=1} ব্যবহার করে একটি সম্পূর্ণ CRUD API বানানোর জন্য।

---

# Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- CORS
- dotenv

---

# Server Setup

```js
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
কেন Express.js ব্যবহার করা হয়েছে?
Backend server তৈরি করার জন্য
API route তৈরি ও handle করার জন্য
HTTP request ও response manage করার জন্য
REST API সহজভাবে বানানোর জন্য
কেন CORS ব্যবহার করা হয়েছে?
Frontend (React) এবং Backend আলাদা port এ চললে connection allow করার জন্য
Browser এর CORS error সমস্যা এড়ানোর জন্য
API access সহজ করার জন্য
কেন express.json() ব্যবহার করা হয়েছে?
Client থেকে আসা JSON data read করার জন্য
POST ও PATCH request এর data handle করার জন্য
MongoDB Connection
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
Database Info
Database: simpleCrud
Collection: users
কেন MongoDB ব্যবহার করা হয়েছে?
User data store করার জন্য
Flexible NoSQL structure পাওয়ার জন্য
সহজে CRUD operation করার জন্য
Scalable backend system বানানোর জন্য
1. GET API (Read Data)
সব users আনা
app.get("/users", async (req, res) => {
   const result = await usersCollection.find().toArray();
   res.send(result);
});
কেন ব্যবহার করা হয়েছে?
সব user data দেখানোর জন্য
Frontend এ list দেখানোর জন্য
Single user আনা
app.get("/users/:id", async (req, res) => {
   const id = req.params.id;
   const query = { _id: new ObjectId(id) };

   const result = await usersCollection.findOne(query);
   res.send(result);
});
কেন ব্যবহার করা হয়েছে?
নির্দিষ্ট user এর detail দেখানোর জন্য
Profile বা details page এর জন্য
2. POST API (Create Data)
app.post("/users", async (req, res) => {
   const user = req.body;
   const result = await usersCollection.insertOne(user);
   res.send(result);
});
কেন ব্যবহার করা হয়েছে?
নতুন user add করার জন্য
Registration বা form submit এর জন্য
3. PATCH API (Update Data)
app.patch("/users/:id", async (req, res) => {
   const id = req.params.id;
   const updatedData = req.body;

   const filter = { _id: new ObjectId(id) };

   const updateDoc = {
      $set: {
         name: updatedData.name,
         email: updatedData.email,
         jobRole: updatedData.jobRole
      }
   };

   const result = await usersCollection.updateOne(filter, updateDoc);
   res.send(result);
});
কেন ব্যবহার করা হয়েছে?
Existing user data update করার জন্য
Profile edit করার জন্য
Partial data update করার জন্য
4. DELETE API (Remove Data)
app.delete("/users/:id", async (req, res) => {
   const id = req.params.id;
   const query = { _id: new ObjectId(id) };

   const result = await usersCollection.deleteOne(query);
   res.send(result);
});
কেন ব্যবহার করা হয়েছে?
User delete করার জন্য
Unwanted data remove করার জন্য
Root Route
app.get("/", (req, res) => {
   res.send("hello bangladesh");
});
কেন ব্যবহার করা হয়েছে?
Server চালু আছে কিনা check করার জন্য
Basic test route হিসেবে
Server Start
const port = 5000;

app.listen(port, () => {
   console.log(`Server running on port ${port}`);
});
কেন ব্যবহার করা হয়েছে?
Backend server run করার জন্য
নির্দিষ্ট port এ API চালানোর জন্য
API Summary Table
Method	Route	কাজ
GET	/users	সব users দেখায়
GET	/users/:id	single user দেখায়
POST	/users	নতুন user তৈরি করে
PATCH	/users/:id	user update করে
DELETE	/users/:id	user delete করে
Run Project
node index.js
Project Goal



এই প্রজেক্টের উদ্দেশ্য:

CRUD operation শেখা
REST API বোঝা
MongoDB database ব্যবহার শেখা
Express.js backend development practice করা
```
