var express = require("express");
var app = express();
var port = process.env.PORT || 6700;

app.use(express.json());
app.use(express.static("frontend"));

var users = [
    {
        "id" : 1,
        "name" : "John Doe",
        "gender" : "Male",
        "image" : "john.png"
    },
    {
        "id" : 2,
        "name" : "Jane Doe",
        "gender" : "Female",
        "image" : "jane.png"
    }
]

var nextId = 3;

function findIndex(id){
    for(var i = 0; i < users.length; i++){
        if(users[i].id === id){
            return i;
        }
    }
    return -1;
}

app.get("/api/users", function(req, res){
    return res.status(200).json(users);
})

app.get("/api/users/randomuser", function(req, res){
    if(users.length === 0){
         return res.status(404).json({"message" : "No user found"});
    }

    var randomIndex = Math.floor(Math.random() * users.length);
    // 0.00000001 * 100 = 0
    // 0.9999999 * 100 = 99
    return res.json(users[randomIndex]);
})

app.get("/api/users/:id", function(req, res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index === -1){
        return res.status(404).json({"message" : "User not found with id : " + id});
    }
    return res.json(users[index]);
})

app.post("/api/users", function(req, res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({"message" : "Name and gender are mandatory to create a new user"});
    }
    var newUser = {
        "id" : nextId++,
        "name" : req.body.name,
        "gender" : req.body.gender,
        "image" : req.body.image
    }

    users.push(newUser);
    return res.status(201).json(newUser);
})

app.patch("/api/users/:id", function(req, res){
    var id = Number(req.params.id);
    var index = findIndex(id);

    if(index === -1){
        return res.status(404).json({"message" : "User not found with id : " + id});
    }

    if(req.body.name){
        users[index].name = req.body.name;
    }
    if(req.body.gender){
        users[index].gender = req.body.gender;
    }
    if(req.body.image){
        users[index].image = req.body.image;
    }

    return res.json({"message" : "User updated with id : " + id, "updated user" : users[index]});
});

app.delete("/api/users/:id", function(req, res){
    var id = Number(req.params.id);
    var index = findIndex(id);

    if(index === -1){
        return res.status(404).json({"message" : "User not found with id : " + id});
    }

    var deletedUser = users[index];
    users.splice(index, 1);
    return res.json({"message" : "Deleted User", "deleted-user" : deletedUser});
});

app.listen(port, function () {
    console.log("App running on local host : http://localhost:"+port);
})



