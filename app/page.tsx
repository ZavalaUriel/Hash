import EncryptionPanel from './components/EncryptionPanel';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-white">
          Criptografía
        </h1>
        <EncryptionPanel />
      </main>
    </div>
  );
}
