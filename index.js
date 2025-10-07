const express = require('express');
const app = express();
app.use(express.json())
const userRouter = require('./routes/users');
const path = require('path')


// Add User Router
app.use('/api/v1/user', userRouter);

app.get('/home', (req,res) => {
  const filePath = path.join(__dirname, 'home.html')
   return res.sendFile(filePath)
})



app.use((err,req,res,next) => {
  res.status(500).send('Server Error')
})


const PORT = process.env.port || 8001
app.listen(PORT, () => {
console.log(`web is listening on ${PORT}`)
})
