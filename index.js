const express=require('express');
const app=express();

const PORT=process.env.PORT || 3000;

app.get('/home',(req,resp)=>{
    return resp.json({
        status: 'OK',
        message: 'Hello'
    });
});

app.listen(PORT,()=>{
    console.log(`Server started at PORT ${PORT}`);
});

/*
    Node v22.17.0 should be installed
    npm should be installed
*/