const express = require('express')
const router = express.Router()

const {
  createGoal,
  getGoals,
  updateGoalStatus
} = require('../controllers/goalController')

router.post('/create', createGoal)
router.get('/', getGoals)
router.put('/status/:id', updateGoalStatus)

module.exports = router