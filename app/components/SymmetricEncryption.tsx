'use client';

import { useState } from 'react';
import CryptoJS from 'crypto-js';

type Algorithm = 'AES' | 'DES' | 'TripleDES';

export default function SymmetricEncryption() {
  const [message, setMessage] = useState('');
  const [key, setKey] = useState('');
  const [encrypted, setEncrypted] = useState('');
  const [decrypted, setDecrypted] = useState('');
  const [algorithm, setAlgorithm] = useState<Algorithm>('AES');

  const handleEncrypt = () => {
    if (!message || !key) return;
    try {
      let ciphertext = '';
      switch (algorithm) {
        case 'AES':
          ciphertext = CryptoJS.AES.encrypt(message, key).toString();
          break;
        case 'DES':
          ciphertext = CryptoJS.DES.encrypt(message, key).toString();
          break;
        case 'TripleDES':
          ciphertext = CryptoJS.TripleDES.encrypt(message, key).toString();
          break;
      }
      setEncrypted(ciphertext);
      setDecrypted('');
    } catch (error) {
      alert('Error al encriptar');
    }
  };

  const handleDecrypt = () => {
    if (!encrypted || !key) return;
    try {
      let bytes;
      switch (algorithm) {
        case 'AES':
          bytes = CryptoJS.AES.decrypt(encrypted, key);
          break;
        case 'DES':
          bytes = CryptoJS.DES.decrypt(encrypted, key);
          break;
        case 'TripleDES':
          bytes = CryptoJS.TripleDES.decrypt(encrypted, key);
          break;
      }
      const plaintext = bytes.toString(CryptoJS.enc.Utf8);
      setDecrypted(plaintext || 'Error: clave incorrecta');
    } catch (error) {
      setDecrypted('Error al desencriptar');
    }
  };

  return (
    <div className="bg-black border border-zinc-800 rounded-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-zinc-900 p-3 rounded-lg">
          <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Clave Simétrica</h2>
          <p className="text-xs text-gray-500">{algorithm}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Algoritmo</label>
          <select
            value={algorithm}
            onChange={(e) => {
              setAlgorithm(e.target.value as Algorithm);
              setEncrypted('');
              setDecrypted('');
            }}
            className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          >
            <option value="AES">AES (Advanced Encryption Standard)</option>
            <option value="DES">DES (Data Encryption Standard)</option>
            <option value="TripleDES">Triple DES (3DES)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Mensaje</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            placeholder="Escribe tu mensaje..."
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Clave secreta</label>
          <input
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            placeholder="Tu clave secreta..."
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleEncrypt}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-all transform hover:scale-105"
          >
            Encriptar
          </button>
          <button
            onClick={handleDecrypt}
            className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white font-medium py-3 rounded-lg transition-all transform hover:scale-105"
          >
            Desencriptar
          </button>
        </div>

        {encrypted && (
          <div>
            <label className="block text-sm font-medium text-green-400 mb-2">Encriptado</label>
            <div className="bg-black border border-green-500/30 rounded-lg px-4 py-3 text-green-400 text-sm break-all font-mono">
              {encrypted}
            </div>
          </div>
        )}

        {decrypted && (
          <div>
            <label className="block text-sm font-medium text-purple-400 mb-2">Desencriptado</label>
            <div className="bg-black border border-purple-500/30 rounded-lg px-4 py-3 text-purple-400 text-sm break-all">
              {decrypted}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
