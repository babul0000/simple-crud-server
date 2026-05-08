const express = require('express');
const app = express();
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const port = process.env.PORT || 5000;

// মিডলওয়্যার কনফিগারেশন
app.use(cors());
app.use(express.json());

// ডাটাবেস কানেকশন ইউআরআই
const uri = `mongodb+srv://simpleCrud:G0XGabtKXVSY9xhb@cluster0.vhfnndv.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

const run = async () => {
    try {
        await client.connect();

        const db = client.db('simpleCrud');
        const userCollection = db.collection('users');


        // সব ইউজার ডাটা একসাথে পাওয়ার জন্য
        app.get('/users', async (req, res) => {
            const cursor = userCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        });



        // আইডি দিয়ে নির্দিষ্ট কোনো ইউজারের তথ্য দেখার জন্য
        app.get('/users/:id', async (req, res) => {
            const id = req.params.id;
            // আইডি ভ্যালিড কি না চেক করে অবজেক্ট আইডি তৈরি করা
            if (!ObjectId.isValid(id)) {
                return res.status(400).send({ error: "Invalid ID" });
            }
            const query = { _id: new ObjectId(id) };
            const user = await userCollection.findOne(query);
            res.send(user);
        });

        // নতুন ইউজার তৈরি করার জন্য
        app.post('/users', async (req, res) => {
            const newUser = req.body;
            const result = await userCollection.insertOne(newUser);
            res.send(result);
        });


        app.patch('/users/:id', async (req, res) => {
            const id = req.params.id;
            const filter = {
                _id: new ObjectId(id)
            }
            const modify = req.body;
            const updateDocument = {
                $set: {
                    name: modify.name,
                    email: modify.email,
                    role: modify.jobRole,

                }
            }
            const result = await userCollection.updateOne(filter, updateDocument)
            res.send(result)
        })



        // আইডি অনুযায়ী ইউজার ডিলিট করার জন্য
        app.delete('/users/:id', async (req, res) => {
            const id = req.params.id;
            // আইডি ভ্যালিডেশন এবং ডিলিট কুয়েরি
            if (!ObjectId.isValid(id)) {
                return res.status(400).send({ error: "Invalid ID" });
            }
            const query = { _id: new ObjectId(id) };
            const result = await userCollection.deleteOne(query);
            res.send(result);
        });

        // ডাটাবেস কানেকশন চেক করার জন্য পিং
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // কানেকশন সব সময় চালু রাখার জন্য এটি কমেন্ট করা হয়েছে
        // await client.close();
    }
}

run().catch(console.dir);

// সার্ভার রুট পাথ চেক করার জন্য
app.get('/', (req, res) => {
    res.send('hello bangladesh');
});

// সার্ভার লিসেনিং পোর্ট
app.listen(port, () => {
    console.log(`finally success fully project ${port}`);
});