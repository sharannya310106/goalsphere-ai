const Goal = require('../models/Goal')

// CREATE GOAL (AI-like breakdown)
const createGoal = async (req, res) => {
  try {
    const { title, description } = req.body

    let milestones = []

    const lowerTitle = title.toLowerCase()

    if (lowerTitle.includes("learn")) {
      milestones = [
        { text: "Understand basics" },
        { text: "Watch tutorials" },
        { text: "Build mini project" },
        { text: "Practice regularly" }
      ]
    } 
    else if (lowerTitle.includes("project")) {
      milestones = [
        { text: "Plan project" },
        { text: "Build frontend" },
        { text: "Build backend" },
        { text: "Test & deploy" }
      ]
    } 
    else {
      milestones = [
        { text: "Define goal" },
        { text: "Break into tasks" },
        { text: "Execute tasks" },
        { text: "Complete goal" }
      ]
    }

    const goal = await Goal.create({
      title,
      description,
      milestones
    })

    res.status(201).json(goal)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET ALL GOALS
const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find()
    res.json(goals)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// UPDATE STATUS (APPROVE / REJECT)
const updateGoalStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    const goal = await Goal.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    )

    res.json(goal)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  createGoal,
  getGoals,
  updateGoalStatus
}