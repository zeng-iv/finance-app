import { useState } from 'react'

function App() {
  const [code, setCode] = useState('600519')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchPrediction = async () => {
    if (!/^\d+$/.test(code)) {
      alert("请输入有效的数字股票代码")
      return
    }
    setLoading(true)
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/predict/${code}`)
      if (!response.ok) throw new Error('API Error')
      const result = await response.json()
      setData(result)
    } catch (error) {
      console.error("Error:", error)
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-md mx-auto bg-slate-900 p-6 rounded-xl border border-slate-700 shadow-2xl">
        <h1 className="text-2xl font-bold mb-6 text-emerald-400">A-Share Predictor</h1>
        <input 
          value={code} 
          onChange={(e) => setCode(e.target.value)}
          className="w-full bg-slate-800 p-3 rounded mb-4 border border-slate-700 text-white"
        />
        <button 
          onClick={fetchPrediction}
          className="w-full bg-emerald-600 hover:bg-emerald-500 p-3 rounded font-bold"
        >
          {loading ? 'Analyzing...' : 'Fetch Prediction'}
        </button>

        {data && (
          <div className="mt-6 p-4 bg-slate-800 rounded border border-emerald-900">
            <p>Stock: <span className="font-bold">{data.stock_code}</span></p>
            <p>Prediction: <span className="font-bold text-emerald-400">{data.prediction}</span></p>
            <p>Probability: {(data.probability * 100).toFixed(1)}%</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
