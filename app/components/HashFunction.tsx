'use client';

import { useState } from 'react';
import CryptoJS from 'crypto-js';

export default function HashFunction() {
  const [message, setMessage] = useState('');
  const [md5Hash, setMd5Hash] = useState('');
  const [sha256Hash, setSha256Hash] = useState('');
  const [sha512Hash, setSha512Hash] = useState('');

  const generateHashes = () => {
    if (!message) return;
    
    try {
      const md5 = CryptoJS.MD5(message).toString();
      const sha256 = CryptoJS.SHA256(message).toString();
      const sha512 = CryptoJS.SHA512(message).toString();
      
      setMd5Hash(md5);
      setSha256Hash(sha256);
      setSha512Hash(sha512);
    } catch (error) {
      alert('Error al generar hash');
    }
  };

  const clearAll = () => {
    setMessage('');
    setMd5Hash('');
    setSha256Hash('');
    setSha512Hash('');
  };

  return (
    <div className="bg-black border border-zinc-800 rounded-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-zinc-900 p-3 rounded-lg">
          <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Funciones Hash</h2>
          <p className="text-xs text-gray-500">MD5, SHA-256, SHA-512</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Mensaje</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
            placeholder="Escribe tu mensaje..."
            rows={3}
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={generateHashes}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-lg transition-all transform hover:scale-105"
          >
            Generar Hashes
          </button>
          <button
            onClick={clearAll}
            className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white font-medium py-3 rounded-lg transition-all transform hover:scale-105"
          >
            Limpiar
          </button>
        </div>

        {md5Hash && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <label className="text-sm font-medium text-yellow-400">MD5</label>
              <span className="text-xs text-gray-500">(128 bits)</span>
            </div>
            <div className="bg-black border border-yellow-500/30 rounded-lg px-4 py-3 text-yellow-400 text-xs break-all font-mono">
              {md5Hash}
            </div>
          </div>
        )}

        {sha256Hash && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <label className="text-sm font-medium text-cyan-400">SHA-256</label>
              <span className="text-xs text-gray-500">(256 bits)</span>
            </div>
            <div className="bg-black border border-cyan-500/30 rounded-lg px-4 py-3 text-cyan-400 text-xs break-all font-mono">
              {sha256Hash}
            </div>
          </div>
        )}

        {sha512Hash && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <label className="text-sm font-medium text-emerald-400">SHA-512</label>
              <span className="text-xs text-gray-500">(512 bits)</span>
            </div>
            <div className="bg-black border border-emerald-500/30 rounded-lg px-4 py-3 text-emerald-400 text-xs break-all font-mono">
              {sha512Hash}
            </div>
          </div>
        )}

        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 mt-4">
          <p className="text-xs text-gray-500">
            Las funciones hash son unidireccionales.
          </p>
        </div>
      </div>
    </div>
  );
}
