import { useState } from 'react'

interface Props {
  account: any
}

interface MockREC {
  id: number
  installationId: number
  energyMwh: number
  price: string
  owner: string
  forSale: boolean
}

export default function MarketplaceView({ account }: Props) {
  const [recId, setRecId] = useState('')
  const [price, setPrice] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')

  // Mock data for demonstration
  const mockRECs: MockREC[] = [
    {
      id: 1,
      installationId: 1,
      energyMwh: 10,
      price: '1000',
      owner: '5GrwvaEF...Alice',
      forSale: true
    },
    {
      id: 2,
      installationId: 1,
      energyMwh: 15,
      price: '1500',
      owner: '5FHneW46...Bob',
      forSale: false
    }
  ]

  const handleList = async () => {
    if (!account || !recId || !price) {
      setResult('❌ Please fill all fields')
      return
    }

    setLoading(true)
    try {
      setResult(`✅ Listing prepared:
      🎫 REC ID: ${recId}
      💰 Price: ${price} UNIT
      
      In production, this would call:
      contract.list_rec(${recId}, ${price})`)
    } catch (error: any) {
      setResult(`❌ Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleBuy = async (rec: MockREC) => {
    setResult(`✅ Purchase initiated:
    🎫 REC ID: ${rec.id}
    💰 Price: ${rec.price} UNIT
    ⚡ Energy: ${rec.energyMwh} MWh
    
    In production, this would call:
    contract.buy_rec(${rec.id}) with value ${rec.price}`)
  }

  return (
    <div className="space-y-6">
      {/* List REC for Sale */}
      <div className="border-b pb-6">
        <h3 className="font-semibold text-gray-900 mb-4">List Your REC</h3>
        <div className="space-y-3">
          <input
            type="number"
            value={recId}
            onChange={(e) => setRecId(e.target.value)}
            placeholder="REC ID"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price (in UNIT)"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={handleList}
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            {loading ? '⏳ Listing...' : '📋 List for Sale'}
          </button>
        </div>
      </div>

      {/* Available RECs */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Available RECs</h3>
        <div className="space-y-3">
          {mockRECs.map((rec) => (
            <div
              key={rec.id}
              className={`p-4 rounded-lg border ${
                rec.forSale ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-gray-900">REC #{rec.id}</p>
                  <p className="text-sm text-gray-600">⚡ {rec.energyMwh} MWh</p>
                  <p className="text-xs text-gray-500">Installation #{rec.installationId}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">{rec.price} UNIT</p>
                  {rec.forSale ? (
                    <span className="text-xs text-green-600 font-semibold">🟢 For Sale</span>
                  ) : (
                    <span className="text-xs text-gray-500">Not Listed</span>
                  )}
                </div>
              </div>
              <p className="text-xs text-gray-500 mb-2">Owner: {rec.owner}</p>
              {rec.forSale && (
                <button
                  onClick={() => handleBuy(rec)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2 px-4 rounded transition"
                >
                  💳 Buy REC
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {result && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <pre className="text-xs whitespace-pre-wrap text-gray-700">{result}</pre>
        </div>
      )}

      <div className="text-xs text-gray-500 mt-4">
        💡 Real marketplace data requires contract queries via CLI or full integration
      </div>
    </div>
  )
}
