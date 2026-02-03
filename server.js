const express = require("express");
const sequelize = require("./config/config");


//authors model
const Authors = require('./models/Authors')

const app = express();

app.use(express.json())

// första sida 
app.get("/", (req, res) => {
  res.json({ message: "welcom from server" });
});


// skappa ny author
app.post('/api/authors' , async (req , res ) =>{
    const {name , year_of_birth} = req.body
    try{
        if (!name || !year_of_birth) {
            res.status(400).json({error: 'name and birthday are required'})
        }
        Authors.create({name , year_of_birth}).then((author)=>{
            res.status(201).json(author)
        })

    } catch (err) {
        res.status(500).json({message: 'kan inte fetcha authors ' ,error: err})
    }
} )

// get all authors 
app.get('/api/authors' , async (req,res) =>{
    try {
        const allAuthors = await Authors.findAll()
        if (allAuthors.length === 0 ) {
            return res.status(404).json({message: 'kan inte hitta authors'})
        }
        res.json(allAuthors)
    }catch (err) {
        res.status(500).json({message: 'kan inte fetcha authors ' ,error: err})
    }
})

// get author by id
app.get('/api/authors/:id' , async (req,res) =>{
    const {id} = req.params
    try {
        const author = await Authors.findByPk(id)
        if(!author) {
                        return res.status(404).json({message: 'kan inte hitta author'})

        }
       
        
        res.json(author)
    }catch (err) {
        res.status(500).json({message: 'kan inte fetcha authors ' ,error: err})
    }
})


// delete author by id 
app.delete('/api/authors/:id' , async (req,res) =>{
    const {id} = req.params
    try {
        const excistauthor = await Authors.findByPk(id)
        if(!excistauthor) {
                        return res.status(404).json({message: 'kan inte hitta author'})
        }
        await excistauthor.destroy();
       
        
        res.json({message: "aurthor deleted" , excistauthor})
    }catch (err) {
        res.status(500).json({message: 'kan inte fetcha authors ' ,error: err})
    }
})


// update aurthor by id

app.put('/api/authors/:id' , async (req,res) =>{
    const {id} = req.params
    const {name , year_of_birth} = req.body

    try {
        const author = await Authors.findByPk(id)
        if(!author) {
                        return res.status(404).json({message: 'kan inte hitta author'})

        }
       
        await author.update({name , year_of_birth})
        res.json({message: "author updeterad" ,  author})
    }catch (err) {
        res.status(500).json({message: 'kan inte fetcha authors ' ,error: err})
    }
})



sequelize
  .authenticate()
  .then(() => {
    sequelize
      .sync()
      .then(() => {
        console.log("database created");
      })
      .catch((err) => {
        console.error("error with connecting to database", err);
      });
  })
  .catch((err) => {
    console.error("error with connecting to database", err);
  });

const port = 3000;

app.listen(port, () => {
  console.log("server starts with port : ", port);
});
