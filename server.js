const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({origin: '*'}));

app.get('/api/endpoints', (req, res) => {
    res.json({
        message: 'Це API-сервер. Будь ласка, надсилайте запити з клієнтської сторони (браузер, Postman, fetch тощо) на конкретні ендпоінти нижче',
        endpoints: [
            'GET /api/facts',
        ]
    });
});
app.get('/', (req, res) => {
    res.type('html').send(`<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>API Rack - панель ендпоінтів</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
</head>
<body>
   <p>Сайт для запитів</p>
</body>
</html>`);
});
const me=[
    {
        "fact":"Мені подобається грати в футбол"
    },
    {
        "fact":"Живу в Одеській області"
    },
    {
        "fact":"Почав ходити в ШАГ з 9 років"
    },
    {
        "fact":"Є молодша сестра"
    },
    {
        "fact":"Мама хотіла щоб народився літом(народився 31 серпня)"
    },
    {
        "fact":"Закінчив 9 клас"
    },
    {
        "fact":"Маю 4 групу крові "
    },
    {
        "fact":"Люблю проводити час на вулиці"
    },
    {
        "fact":"Є німецька вівчарка"
    },
    {
        "fact":"Хочу стати програмістом"
    }
]
app.get('/api/facts', async (req, res) => {
       res.json(me);
});
app.listen(port, () => {
    console.log(`Сервер запущено на порту ${port}`);
});