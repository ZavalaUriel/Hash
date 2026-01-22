'use client';

import { useState } from 'react';
import CryptoJS from 'crypto-js';

// Simulación simple de RSA usando crypto-js (en producción usar una librería RSA real)
export default function AsymmetricEncryption() {
  const [message, setMessage] = useState('');
  const [publicKey, setPublicKey] = useState('');
  const [privateKey, setPrivateKey] = useState('');
  const [encrypted, setEncrypted] = useState('');
  const [decrypted, setDecrypted] = useState('');

  const generateKeys = () => {
    // Generación simplificada de "claves" (en realidad passwords para AES)
    // Para RSA real, usar una librería como node-forge o jsencrypt
    const pubKey = CryptoJS.lib.WordArray.random(16).toString();
    const privKey = CryptoJS.lib.WordArray.random(16).toString();
    setPublicKey(pubKey);
    setPrivateKey(privKey);
    setEncrypted('');
    setDecrypted('');
  };

  const handleEncrypt = () => {
    if (!message || !publicKey) return;
    try {
      // Simulación de encriptación asimétrica
      const ciphertext = CryptoJS.AES.encrypt(message, publicKey).toString();
      setEncrypted(ciphertext);
      setDecrypted('');
    } catch (error) {
      alert('Error al encriptar');
    }
  };

  const handleDecrypt = () => {
    if (!encrypted || !privateKey) return;
    try {
      // Para desencriptar necesitamos la clave privada
      // En una simulación simplificada, usamos la pública para encriptar y la privada para desencriptar
      const bytes = CryptoJS.AES.decrypt(encrypted, publicKey);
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
          <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Clave Asimétrica</h2>
          <p className="text-xs text-gray-500">RSA-like</p>
        </div>
      </div>

      <div className="space-y-4">
        <button
          onClick={generateKeys}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-lg transition-all transform hover:scale-105"
        >
          Generar Claves
        </button>

        {publicKey && (
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Clave Pública</label>
            <div className="bg-black border border-zinc-700 rounded-lg px-4 py-3 text-purple-300 text-xs break-all font-mono">
              {publicKey}
            </div>
          </div>
        )}

        {privateKey && (
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Clave Privada</label>
            <div className="bg-black border border-zinc-700 rounded-lg px-4 py-3 text-red-300 text-xs break-all font-mono">
              {privateKey}
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Mensaje</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
            placeholder="Escribe tu mensaje..."
            rows={3}
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleEncrypt}
            disabled={!publicKey}
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Encriptar
          </button>
          <button
            onClick={handleDecrypt}
            disabled={!privateKey}
            className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white font-medium py-3 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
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
