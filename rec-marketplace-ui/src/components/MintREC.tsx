import { useState } from 'react'

interface Props {
  account: any
}

export default function MintREC({ account }: Props) {
  const [installationId, setInstallationId] = useState('')
  const [energyMwh, setEnergyMwh] = useState('')
  const [generationDate, setGenerationDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')

  const handleMint = async () => {
    if (!account || !installationId || !energyMwh || !generationDate) {
      setResult('❌ Please fill all fields')
      return
    }

    setLoading(true)
    setResult('')

    try {
      const timestamp = Math.floor(new Date(generationDate).getTime() / 1000)
      
      setResult(`✅ REC Mint data prepared:
      🏭 Installation ID: ${installationId}
      ⚡ Energy: ${energyMwh} MWh
      📅 Generation Date: ${generationDate}
      
      In production, this would call:
      contract.mint_rec(${installationId}, ${energyMwh}, ${timestamp})
      
      Each 1 MWh = 1 REC Token`)
      
      console.log('Would mint REC:', { installationId, energyMwh, timestamp })
      
    } catch (error: any) {
      setResult(`❌ Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Installation ID
        </label>
        <input
          type="number"
          value={installationId}
          onChange={(e) => setInstallationId(e.target.value)}
          placeholder="e.g., 1"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Energy Generated (MWh)
        </label>
        <input
          type="number"
          value={energyMwh}
          onChange={(e) => setEnergyMwh(e.target.value)}
          placeholder="e.g., 10"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Generation Date
        </label>
        <input
          type="date"
          value={generationDate}
          onChange={(e) => setGenerationDate(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <button
        onClick={handleMint}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? '⏳ Minting...' : '🎫 Mint REC Token'}
      </button>

      {result && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <pre className="text-xs whitespace-pre-wrap text-gray-700">{result}</pre>
        </div>
      )}

      <div className="text-xs text-gray-500 mt-2">
        💡 Tip: Use the CLI for full functionality:
        <code className="block mt-1 bg-gray-100 p-2 rounded font-mono">
          cargo contract call --message mint_rec
        </code>
      </div>
    </div>
  )
}
