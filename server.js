const express = require('express')

const app = express()

app.use(express.json())
const urls = []
app.post("/shorten",(req,res)=>{
    if(!req.body.url){
        return res.status(400).json({message:"Enter a url"})
    }

    const shortcode = Math.random().toString(36).substring(2,8)

    const entry = {
        id: urls.length + 1,
        original:req.body.url,
        shorten:shortcode,
        clicks:0
    }

    urls.push(entry)


    res.status(201).json({
        original:entry.original,
        shortened:`http://localhost:3000/${shortcode}`
    })


})


app.get('/:code', (req, res) => {
  const entry = urls.find(u => u.shorten === req.params.code)

  if (!entry) {
    return res.status(404).json({ message: 'URL not found' })
  }

  entry.clicks++

  res.redirect(entry.original)
})

app.get('/test', (req, res) => {
  res.json({ message: 'working' })
})

app.listen(3000,()=>{
    console.log("http://localhost:3000");
})