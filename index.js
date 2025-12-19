const express = require('express');
const {engine}= require('express-handlebars');

const app = express();

app.engine('hbs',engine({
    extname: '.hbs',
    defaultLayout: false,
}))

app.set('view engine', 'hbs');

app.set('views', './views');

app.get('/', (req,res)=> {
    const user = {
        name: 'Budi',
        email: 'budi@example.com',
        mahasiswa: false ,
        Hobi: ['membaca', 'bersepeda', 'memasak'],
        mata_kuliah: [
            {nama: 'Matematika',sks: 3 },
            {nama: 'Fisika',sks: 4},
            {nama: 'Pemrograman',sks: 3}
        ]
    };
    res.render('index',{user})
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');

});