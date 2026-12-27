const express = require('express');
const fs=require('fs');
const users = require('./users');
const mongoose=require('mongoose');

const app = express();
const PORT =8000;



const userSchema=new mongoose.Schema({
firstName:{
    type : String,
    required: true,
},
lastName:{
    type:String,
},
email:{
    type: String,
    required: true,
unique: true,
},
jobTitle:{
    type: String,
},
gender:{
    type: String,   
}
})

app.use(express.urlencoded({extended:false}));

app.use((req,res,next)=>{
console.log("HEY from middleware");
})

app.get('/users',(req,res)=>{
const html=`<ul>
${users.map((user)=>`<li>${user.first_name}</li>`).join('')}
</ul>`
res.send(html);
})

app.get('/api/users',(req,res)=>{
  return res.json(users);
})

app.route('/api/users/:id')
.get((req,res)=>{
    const id=Number(req.params.id);
    const user=users.find((user)=>user.id===id);
    if(!user){
        return res.status(404).json({message:'User not found'});
    }
    return res.json(user); 
})
.patch((req, res) => {
    const id = Number(req.params.id);

    const userIndex = users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    const body = req.body;

    users[userIndex] = { ...users[userIndex], ...body };

    fs.writeFile('./users.json', JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({ message: 'Internal Server Error' });
        }

        return res.json({
            message: 'User updated successfully',
            user: users[userIndex]
        });
    });
})
.delete((req, res) => {
    const id = Number(req.params.id);

    const userIndex = users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    users.splice(userIndex, 1);

    fs.writeFile('./users.json', JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({ message: 'Internal Server Error' });
        }

        return res.json({ message: 'User deleted successfully' });
    });
})


app.post('/api/users', (req, res) => {
    const body = req.body;
// console.log(body);
if(!body.first_name || !body.last_name || !body.email) {
        return res.status(400).json({
            message: 'Missing required fields'
        });
    }
    users.push({ ...body, id: users.length + 1 });

    fs.writeFile('./users.json', JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({
                message: 'Internal Server Error'
            });
        }

        return res.status(201).json({
            message: 'User added successfully',
            id: users.length
        });
    });
})
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
