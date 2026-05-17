import { useState, useEffect } from 'react'
import axios from 'axios'

function Goals() {

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [goals, setGoals] = useState([])

  const fetchGoals = async () => {
    const res = await axios.get('http://localhost:5000/api/goals')
    setGoals(res.data)
  }

  useEffect(() => {
    fetchGoals()
  }, [])

  const createGoal = async () => {
    await axios.post('http://localhost:5000/api/goals/create', {
      title,
      description
    })

    setTitle('')
    setDescription('')
    fetchGoals()
  }

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/goals/status/${id}`, {
      status
    })

    fetchGoals()
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold mb-6">GoalSphere Dashboard</h1>

      {/* CREATE GOAL */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">

        <input
          className="border p-2 w-full mb-3"
          placeholder="Goal Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-3"
          placeholder="Goal Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          onClick={createGoal}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Create Goal
        </button>

      </div>

      {/* LIST */}
      <div className="grid gap-4">

        {goals.map((g) => (
          <div key={g._id} className="bg-white p-5 rounded-xl shadow">

            <h2 className="text-xl font-bold">{g.title}</h2>
            <p className="text-gray-600">{g.description}</p>

            <p className="mt-2 font-semibold">
              Status: <span className="text-blue-600">{g.status}</span>
            </p>

            {/* MILESTONES */}
            <div className="mt-3">
              <h3 className="font-semibold">Milestones:</h3>

              {g.milestones?.map((m, i) => (
                <div key={i} className="text-sm text-gray-700">
                  • {m.text}
                </div>
              ))}
            </div>

            {/* ACTIONS */}
            <div className="flex gap-2 mt-3">

              <button
                onClick={() => updateStatus(g._id, "approved")}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Approve
              </button>

              <button
                onClick={() => updateStatus(g._id, "rejected")}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Reject
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Goals