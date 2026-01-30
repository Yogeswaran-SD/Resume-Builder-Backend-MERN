import express from 'express'
import connectdb from './db.js'
import Resume from './model.js'
import cors from 'cors'

const app = express()

connectdb()

app.use(express.json())
app.use(cors({origin:'http://localhost:5173'}))

app.post('/api/saveresume',async(req,res)=>{
    try{
        console.log(req.body)
        const saveresumedata = await new Resume(req.body).save()
        res.send({saveresumedata,message:"Your resume Data saved Successfully"})
    }catch(error){
        console.error(error.message)
    }
})

app.post('/api/login',async(req,res)=>{
    try{
        // console.log(req.body)
        const login = await  Resume.findOne(req.body)
        if (login != null){
            res.send({login, message: "Success"})
        }
    }catch(error){
        console.error(error.message)
    }
})

app.get('/api/resume/:email',async(req,res)=>{
    try{
        console.log(req.params)
        const resumedata = await Resume.findOne(req.params)
        res.send(resumedata)
    }catch(error){
        console.error(error.message)
    }
})

app.get('/',(req,res)=>{
    res.send('Welcome to resume-builder server')
})

app.listen(5000,() =>{
    console.log("Server is running on port 5000")
})

export default app