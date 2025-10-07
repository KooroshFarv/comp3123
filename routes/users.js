const express = require('express')
const routerUser = express.Router();
const fs = require('fs')
const path = require('path')

/*
- Return all details from user.json file to client as JSON format
*/
routerUser.get('/profile', (req,res) => {

    const filePath = path.join(__dirname, '../user.json')
    const data = fs.readFileSync(filePath, 'utf-8')
    const user = JSON.parse(data)
    res.json(user)

});



routerUser.post('/login', (req,res) => {

    const { username, password} = req.body
    const filePath = path.join(__dirname, '../user.json')
    const data = fs.readFileSync(filePath, 'utf8')
    const user = JSON.parse(data)

    if (username !== user.username) {
        res.json({ status : false, message : 'username is invalid'})
    }else if (password !== user.password) {
        res.json({status: false, message : ' pass is invalid'})
    } else {
        res.json({status :true, message: 'user is valid'})
    }
 

});

/*
- Modify /logout route to accept username as parameter and display message
    in HTML format like <b>${username} successfully logout.<b>
*/
routerUser.get('/logout/:username', (req,res) => {
  const {username} = req.params
  res.send(`${username} logged out`)
});

module.exports = routerUser;