const express = require("express");
const app = express();
const usermodel = require("./models/usermodel");
const postmodel = require("./models/postmodel");

app.get('/', (req, res) => {
    res.send("hey");
});

app.get('/create', async (req, res) => {
    const user = await usermodel.create({
        username: "user1",
        email: "user1@gmail.com",
        age: 20,
        posts: ["692f7512919860297483814a"] 
    });
    res.send(user);
});

app.get('/post/create', async (req, res) => {
    try {
        const user = await usermodel.findOne({ username: "user1" });

        if (!user) {
            return res.status(404).send("User not found");
        }

        const post = await postmodel.create({
            postdata: "post1",
            user: user._id
        });

        user.posts.push(post._id);
        await user.save();

        res.send({ post, user });
    } catch (err) {
        res.status(500).send(err.message);
    }
});


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});