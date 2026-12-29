const express =require('express');
const path=require('path');
const {connectDB}=require('./connection');
const urlRoute=require('./Routes/url');
const URL=require('./Models/url');
const app=express();
const staticRoute=require('./Routes/staticRoutes');
const PORT=3001;

connectDB("mongodb://localhost:27017/shortUrl").then(()=>{
    console.log("Database connected");
});

app.set('view engine','ejs');
app.set('views',path.resolve('./Views'));


app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use("/url",urlRoute);
app.use('/',staticRoute);

app.get('/url/test',async (req,res)=>{
    const allURLs=await URL.find({});
    return res.render('home',{urls:allURLs});
})

app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now()
                }
            }
        }
    );

    if (!entry) {
        return res.status(404).send('URL not found');
    }

    return res.redirect(entry.redirectURL);
}); 

app.listen(PORT,()=>{
console.log(`Server is running on port:${PORT}`);
})
