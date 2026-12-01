import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, AlertCircle } from 'lucide-react'

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://127.0.0.1:8000' : '')
).replace(/\/$/, '')

function App() {
  const [code, setCode] = useState('600519')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isFetching, setIsFetching] = useState(false)

  const fetchPrediction = async () => {
    if (isFetching) return
    const trimmed = code.trim()
    if (!/^\d{6}$/.test(trimmed)) {
      setError('请输入 6 位数字 A 股股票代码（如 600519、000001）')
      setData(null)
      return
    }
    setError(null)
    setLoading(true)
    setIsFetching(true)
    try {
      const response = await fetch(`${API_BASE}/api/predict/${trimmed}`)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const result = await response.json()
      setData(result)
    } catch (e) {
      setError('后端服务未连接或接口返回异常')
      setData(null)
    } finally {
      setLoading(false)
      setIsFetching(false)
    }
  }

  const chartData = [
    { name: 'T-2', val: 10.2 },
    { name: 'T-1', val: 10.3 },
    { name: 'T', val: 10.5 },
    { name: 'T+1', val: data ? data.price : 10.5 },
  ]

  return (
    <div className="min-h-screen bg-[#0b0f19] p-8 text-slate-200 flex items-center justify-center">
      <div className="w-full max-w-xl mx-auto bg-slate-900 p-8 rounded-2xl border border-slate-700 shadow-2xl">
        <h1 className="text-3xl font-bold mb-2 text-emerald-400 flex items-center gap-2">
          <TrendingUp /> A-Share Predictor
        </h1>
        <p className="text-sm text-slate-400 mb-6">
          前后端分离 A 股涨跌预测原型（React + FastAPI）
        </p>

        <div className="flex gap-2 mb-6">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchPrediction()}
            className="flex-1 bg-slate-800 p-3 rounded-lg border border-slate-700 focus:outline-none focus:border-emerald-500 text-white"
            placeholder="输入 6 位股票代码（如 600519）..."
          />
          <button
            onClick={fetchPrediction}
            disabled={isFetching}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 px-6 py-2 rounded-lg font-bold text-white transition-all cursor-pointer"
          >
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-rose-400 mb-4 bg-rose-400/10 border border-rose-500/30 p-3 rounded-lg text-sm">
            <AlertCircle size={18} /> {error}
          </div>
        )}

        {data && (
          <div className="space-y-6">
            <div className="h-48 w-full bg-slate-950/60 rounded-xl p-3 border border-slate-800">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis hide domain={['auto', 'auto']} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                    }}
                  />
                  <Line type="monotone" dataKey="val" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                <p className="text-xs text-slate-400">Stock Code</p>
                <p className="text-xl font-bold text-white">{data.stock_code}</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                <p className="text-xs text-slate-400">Prediction</p>
                <p className="text-xl font-bold text-emerald-400">{data.prediction}</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                <p className="text-xs text-slate-400">Confidence</p>
                <p className="text-xl font-bold text-white">{(data.probability * 100).toFixed(1)}%</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
