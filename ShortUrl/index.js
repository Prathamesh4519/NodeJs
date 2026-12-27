const express =require('express');
const {connectDB}=require('./connection');
const urlRoute=require('./Routes/url');
const URL=require('./Models/url');
const app=express();
const PORT=3001;

connectDB("mongodb://localhost:27017/shortUrl").then(()=>{
    console.log("Database connected");
});
app.use(express.json());
app.use("/url",urlRoute);

app.get('/:shortId', async (req,res)=>{
const shortId=req.params.shortId;
const entry=await URL.findOneAndUpdate({shortId},{$push:{visitedHistory:{timestamp:Date.now()}}});
res.redirect(entry.redirectURL);
})

app.listen(PORT,()=>{
console.log(`Server is running on port:${PORT}`);
})
