// Initialize the express 
const express = require ('express');
const mongoose = require ('mongoose');

const app = express();
const port = 5000;

// using json 
app.use(express.json());

//connect to mongodb
mongoose.connect("mongodb://localhost:27017/SmartWasteDB")
.then(() => {
    
    console.log("MongoDB connected successfully!");
})
    .catch((error) => {
        console.error("Error connecting to MongoDB:", error);
    });
  
//enable cors
const cors = require('cors');
const corsOptions = {
    origin: ['http://localhost:3000'],
    credentials: true,
    methods: ["GET", "PUT", "DELETE", "PATCH"],
}
app.use(cors(corsOptions));

const userSchema = new mongoose.Schema({
    name: String, 
    email: String, 
    password: String, 
    role: String, 
},  { timestamps: true });

const user = mongoose.model('user', userSchema);

const wastereportSchema = new mongoose.Schema({
    area: String,
    landmark: String, 
    description: String,
    wastetype: String,
    status: String,
   reportedby: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user'
},
    date: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });


const wasteReport = mongoose.model('wasteReport', wastereportSchema);

//health check
app.get("/", (req, res) => {
    res.send("Smart Waste Management app is running successfully with MongoDB ");
});

//add users
app.post("/users", async (req, res) => {
    try {
        const result = await user.insertMany(req.body);

        console.log(result);

        res.status(201).json({
            message: "User saved successfully",
            data: result
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
        });

//get users
app.get("/users", async (req, res) => {
    try {
        const result = await user.find();
        res.send(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//get user by id
app.get("/users/:id", async (req, res) => {
    try {
        const result = await user.findById();
        res.send(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//update user 
app.put("/users/:id", async (req, res) => {
    try {
        const result = await user.findByIdAndUpdate(req.params.id, req.body);
        res.send(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//delete user
app.delete("/users/:id", async (req, res) => {
    try {
        const result = await user.findByIdAndDelete(req.params.id); 
        res.send(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//create waste report
app.post("/wastereports", async (req, res) => {
    try {
        const result = await wasteReport.insertMany(req.body);

        console.log(result);

        res.status(201).json({
            message: "Waste report saved successfully",
            data: result
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
        });

//get all waste reports
app.get("/wastereports", async (req, res) => {
    try {
        const result = await wasteReport.find();
        res.send(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//get waste report by id
app.get("/wastereports/:id", async (req, res) => {
    try {
        const result = await wasteReport.findById(req.params.id);
        res.send(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//update waste report
app.put("/wastereports/:id", async (req, res) => {
    try {
        const result = await wasteReport.findByIdAndUpdate(req.params.id, req.body);
        res.send(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}); 

//update waste report status
app.patch("/wastereports/:id/status", async (req, res) => {
    try {
        const result = await wasteReport.findByIdAndUpdate(req.params.id, { status: req.body.status });
        res.send(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}); 

//delete waste report
app.delete("/wastereports/:id", async (req, res) => {
    try {
        const result = await wasteReport.findByIdAndDelete(req.params.id);
        res.send(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});