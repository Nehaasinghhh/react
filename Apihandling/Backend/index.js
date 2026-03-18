import express from 'express';

const app = express();

app.get('/api/product')

const port = process.env.PORT || 3000;
app.listen(port,() => {
    console.log('Server running on port ${port}');
});