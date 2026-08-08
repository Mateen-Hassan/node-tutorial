const http= require('http');
const server=http.createServer((req,res)=>{
   if(req.url==='/'){
      res.write( `<h1>Hello to my site!</h1>`)
      res.end();
   }else if(req.url==='/about-us')
   {
      res.write( `<h1>We are 23 year old company with trusted customers worldwide.</h1>
         <p>You can find plenty of info about our business here.</p>`)
      res.end();
   }else{
      res.write(`<a href="/">here</a>`)
      res.end();
   }
})

server.listen(4000)