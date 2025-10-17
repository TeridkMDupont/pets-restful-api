require("dotenv").config()
//use this in place of const dotenv = require('dotenv'); -> dotenv.config();
const express =  require('express');
const app = express();
const mongoose = require('mongoose');
const logger = require('morgan');
const cors = require('cors');

const petRouter = require('./controllers/pets.js')

app.use(cors({ origin: 'http://localhost:5173'}));// if the cors function is empty it will allow all domains to access our resources  ex: app.use(cors());

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}`)
});

app.use(express.json());
app.use(logger('dev'));


//POST:create - /pets


//GET:index - /pets (all pets)


//GET:show  - /pets/:petId (singular pet)


//PUT:update - /pets/:petId

//DELETE: delete -/pets/:petId

app.use('/pets', petRouter);

app.listen(3000, () => {
    console.log('The express app is ready!');
});
