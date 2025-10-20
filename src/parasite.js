import express from 'express';

const port = 8787;

const app = express();

app.use((req, res, next) => {

    console.log(req.originalUrl);

    next();
});

app.get("/", (req, res, next) => {
    res.sendStatus(200);
});

app.listen(port, '127.0.0.1', (err) => err ? console.error(err) : console.log("Listening on port %s", port));
