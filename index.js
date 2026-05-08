const express = require('express');
const app = express();
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://simpleCrud:G0XGabtKXVSY9xhb@cluster0.vhfnndv.mongodb.net/?appName=Cluster0`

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

        const db = client.db('simpleCrud')
        const userCollection = db.collection('users');
        // const userCollection = db.collections('users');

        // normal data fetch korar jonno ata use kora hyche

        app.get('/users', async (req, res) => {
            const cursor = userCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        // details a click korle kichu hobe new akta page a cole jabe sey jonno at function ta lekha hyche 
        app.get('/users/:id', async (req, res) => {
            const id = req.params.id;
            const query = {
                _id: new ObjectId(id)
            }
            const user = await userCollection.findOne(query)
            console.log(id);

            res.send(user)
        })

// notun data create korar jonno ay seytem use kora hoy

        app.post('/users', async(req, res) => {
            const newUser = req.body;
            const result = await userCollection.insertOne(newUser)
            res.send(result);
        })

        // delete korar jonno ay function ta lekha hyche 


        app.delete('/users/:id', async (req, res) => {
            try {
                const id = req.params.id;

                // ১. প্রথমে সরাসরি String হিসেবে ডিলিট করার চেষ্টা করুন
                // আপনার বর্তমান ডেটাবেস ফরম্যাট অনুযায়ী এটি কাজ করার কথা
                let result = await userCollection.deleteOne({ _id: id });

                // ২. যদি ডিলিট না হয় (deletedCount: 0), তবে ObjectId হিসেবে চেষ্টা করুন
                if (result.deletedCount === 0) {
                    // আইডি ভ্যালিড কি না চেক করে ObjectId তে রূপান্তর
                    if (ObjectId.isValid(id)) {
                        result = await userCollection.deleteOne({ _id: new ObjectId(id) });
                    }
                }

                console.log(`Delete attempt for ID: ${id}, Result:`, result);
                res.send(result);
            } catch (error) {
                console.error("Delete Error:", error);
                res.status(500).send({ message: "Server error", error: error.message });
            }
        });



        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // await client.close();
    }
}

run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('hello bangladesh')
})

app.listen(port, () => {
    console.log(`finally success fully project ${port}`);

})



