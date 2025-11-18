import Header from '~/components/Header'
import Footer from '~/components/Footer'
import RegisterInstallation from '~/components/RegisterInstallation'
import MintREC from '~/components/MintREC'
import MarketplaceView from '~/components/MarketplaceView'
import { useConnect } from '~/hooks/useConnect'


function App() {
  const { selectedAccount } = useConnect()

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-green-50 to-blue-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">
            <span>🌞 REC Marketplace</span>
          </h1>
          <p className="text-xl text-white/90 mb-2">
            Decentralized Renewable Energy Certificate Trading
          </p>
          <p className="text-sm text-white/80 font-mono">
            Powered by Polkadot • Built with ink!
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto py-8 px-4 flex-grow">
        {!selectedAccount ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
              <span className="text-6xl mb-4 block">🔌</span>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Connect Your Wallet
              </h2>
              <p className="text-gray-600">
                Please connect your Polkadot wallet to access the REC Marketplace
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
            {/* Left Column - Actions */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span>⚡</span>
                  <span>Register Solar Installation</span>
                </h2>
                <RegisterInstallation account={selectedAccount} />
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span>🎫</span>
                  <span>Mint REC Token</span>
                </h2>
                <MintREC account={selectedAccount} />
              </div>
            </div>

            {/* Right Column - Marketplace */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>🏪</span>
                <span>Marketplace</span>
              </h2>
              <MarketplaceView account={selectedAccount} />
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="bg-white/80 backdrop-blur rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              How It Works
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-3xl mb-2">1️⃣</div>
                <p className="font-semibold">Register Installation</p>
                <p className="text-gray-600">Register your solar panel system</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">2️⃣</div>
                <p className="font-semibold">Mint RECs</p>
                <p className="text-gray-600">Create certificates for energy generated</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">3️⃣</div>
                <p className="font-semibold">Trade</p>
                <p className="text-gray-600">Buy and sell RECs on the marketplace</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
