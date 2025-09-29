const express=require('express')
const app=express();


//to serve static files 
app.use(express.static('public'))

const url=require('url')



app.get('/',(req,res)=>{
    // res.send('server is up ')
    res.render('home.ejs')
})

app.get('/saveform',(req,res)=>{

    const result= url.parse(req.url,true)
    console.log(result.query)

    const obj = {data:result.query}

    

    

    res.render('saveform.ejs',obj)
})




const PORT = 2000
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}/`)
})