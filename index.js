const express = require('express')
const app = express()
const cors=require('cors')
const { MongoClient, ServerApiVersion } = require('mongodb');
const port = process.env.PORT ||3000;


// middle wire
app.use(cors())
app.use(express.json())

// coffeeHavenDB
// ApHR8H1sIZ8OCKHp



const uri = "mongodb+srv://coffeeHavenDB:ApHR8H1sIZ8OCKHp@cluster0.cev5wbo.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const coffeeHavenCoolection=client.db('coffeeHaven').collection('menu');



// get database to client
app.get('/menu',async(req,res)=>{
    const result=await coffeeHavenCoolection.find().toArray()
    res.send(result)
})


// data client to database
    app.post('/menu',async(req,res)=>{
const data=req.body;
const result=await coffeeHavenCoolection.insertOne(data);
res.send(result)
    })

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);



app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
