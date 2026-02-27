const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://navya:navya@cluster0.aqu3w.mongodb.net/Expense?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => {
    console.log('Connected!')
  })
  .catch((err) => console.log(err))