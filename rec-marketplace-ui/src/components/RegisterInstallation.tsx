import { useState } from 'react'
import { useInkathon, useRegisteredContract, contractTx } from '@scio-labs/use-inkathon'

interface Props {
  account: any
}

const CONTRACT_ADDRESS = "5Ds12KxkxMEMPJt2NSUKYdwtTPkHw2AXRoadCmitTUQzpAHS"

export default function RegisterInstallation({ account }: Props) {
  const [location, setLocation] = useState('')
  const [capacity, setCapacity] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')

  const { api, activeAccount } = useInkathon()
  const { contract } = useRegisteredContract(CONTRACT_ADDRESS)

  // Convert location string to bytes32
  const locationBytes = new Uint8Array(32)
  const encoder = new TextEncoder()
  const encoded = encoder.encode(location.slice(0, 32))
  locationBytes.set(encoded)
  const locationHash = '0x' + Array.from(locationBytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')


    const handleRegister = async () => {
      if (!account || !location || !capacity || !api || !contract || !activeAccount) {
        setResult('❌ Please connect wallet and fill all fields')
        return
      }
    
      setLoading(true)
      setResult('⏳ Submitting transaction...')
    
      try {
        // Encode the location to bytes32
        const locationBytes = new Uint8Array(32)
        const encoder = new TextEncoder()
        const encoded = encoder.encode(location.slice(0, 32))
        locationBytes.set(encoded)
        const locationHash = '0x' + Array.from(locationBytes)
          .map(b => b.toString(16).padStart(2, '0'))
          .join('')
    
        // Register installation
        const txResult: any = await contractTx(
          api,
          activeAccount.address,
          contract,
          'registerInstallation',
          {},
          [locationHash, parseInt(capacity)]
        )
    
        if (txResult?.result?.isOk) {
          setResult(`✅ Installation registered successfully!
          📍 Location: ${location}
          ⚡ Capacity: ${capacity} kW
          `)
    
          setLocation('')
          setCapacity('')
        } else {
          setResult('❌ Transaction failed or unknown status.')
        }
      } catch (error: any) {
        setResult(`❌ Error: ${error.message || 'Transaction failed'}`)
      } finally {
        setLoading(false)
      }
    }
    

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Installation Location
        </label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g., Mumbai, India"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Capacity (kW)
        </label>
        <input
          type="number"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          placeholder="e.g., 5000"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          disabled={loading}
        />
      </div>

      <button
        onClick={handleRegister}
        disabled={loading || !activeAccount}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? '⏳ Registering...' : '✨ Register Installation'}
      </button>

      {result && (
        <div className={`mt-4 p-4 rounded-lg border ${
          result.includes('✅') ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
        }`}>
          <pre className="text-xs whitespace-pre-wrap text-gray-700">{result}</pre>
        </div>
      )}

      {!activeAccount && (
        <div className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
          ⚠️ Please connect your wallet first
        </div>
      )}
    </div>
  )
}
