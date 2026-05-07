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
        app.get('/users/:id', async(req, res) => {
            const id = req.params.id;
            const query = {
                _id: new ObjectId(id)
            }
            const user = await userCollection.findOne(query)
            console.log(id);

            res.send(user)
        })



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



