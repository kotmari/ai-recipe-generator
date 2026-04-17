import dotenv from 'dotenv'

dotenv.config()

import express from 'express'
import cors from 'cors'

//import routes
import authRoutes from './routes/auth.js'
import userRoutes from './routes/user.js'
import pantryRoutes from './routes/pantry.js'
import recipeRoutes from './routes/recipe.js'
import mealPlanRoutes from './routes/mealPlan.js'
import shoppingListRoutes from './routes/shoppingList.js'

const PORT = process.env.PORT || 8000

const app = express()

//Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true}))


// test route
app.get("/", (req, res) => {
   res.json({message: 'Ai recipe generator api'})
})

//all routes
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/pantry', pantryRoutes)
app.use('/api/recipes', recipeRoutes)
app.use('/api/meal-plans', mealPlanRoutes)
app.use('/api/shopping-list', shoppingListRoutes)

app.listen(PORT, ()=> {
   console.log(`Server running on port ${PORT}`)
   console.log(`Environment: ${process.env.NODE_ENV || 'development'}`)
})