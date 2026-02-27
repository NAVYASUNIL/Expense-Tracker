const express = require("express")
require("./connection")
var expenseModel = require("./model/expense")
var cors = require('cors')

const app = express()

app.use(express.json())
app.use(cors())

// Add expense
app.post("/add", async (req, res) => {
    try {
        await expenseModel(req.body).save()
        res.send({ message: "Expense added successfully!" })
    } catch (error) {
        console.log(error)
        res.send({ message: "Error adding expense" })
    }
})

// View all expenses
app.get("/view", async (req, res) => {
    try {
        var data = await expenseModel.find()
        res.send(data)
    } catch (error) {
        console.log(error)
        res.send({ message: "Error fetching expenses" })
    }
})

// Delete expense
app.delete("/delete/:id", async (req, res) => {
    try {
        await expenseModel.findByIdAndDelete(req.params.id)
        res.send({ message: "Expense deleted successfully!" })
    } catch (error) {
        console.log(error)
        res.send({ message: "Error deleting expense" })
    }
})

// Update expense
app.put("/update/:id", async (req, res) => {
    try {
        await expenseModel.findByIdAndUpdate(req.params.id, req.body)
        res.send({ message: "Expense updated successfully!" })
    } catch (error) {
        console.log(error)
        res.send({ message: "Error updating expense" })
    }
})

app.listen(3004, () => {
    console.log("Server running at port 3004")
})