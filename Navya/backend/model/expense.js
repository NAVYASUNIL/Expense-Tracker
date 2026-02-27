const mongoose = require('mongoose');

var schema = mongoose.Schema({
    title: String,
    amount: Number,
    category: String,
    date: String
})

var ExpenseModel = mongoose.model("expense", schema)

module.exports = ExpenseModel