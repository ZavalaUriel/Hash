'use client';

import { useState } from 'react';

/**
 * Cifrado por Sustitución Polialfabético
 * Combina tres técnicas:
 * 1. Desplazamiento basado en clave (tipo Vigenère)
 * 2. Reordenamiento de bloques
 * 3. Alfabeto personalizado según la clave
 */

export default function CustomSubstitutionCipher() {
  const [message, setMessage] = useState('');
  const [key, setKey] = useState('');
  const [encrypted, setEncrypted] = useState('');
  const [decrypted, setDecrypted] = useState('');

  // Genera un alfabeto personalizado basado en la clave
  const generateCustomAlphabet = (key: string): Map<string, string> => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 ';
    const shuffled = alphabet.split('');
    
    // Usa la clave para generar una permutación pseudo-aleatoria
    let seed = 0;
    for (let i = 0; i < key.length; i++) {
      seed += key.charCodeAt(i);
    }
    
    // Algoritmo de Fisher-Yates modificado con semilla
    for (let i = shuffled.length - 1; i > 0; i--) {
      seed = (seed * 1103515245 + 12345) % 2147483648; // LCG
      const j = seed % (i + 1);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    const map = new Map<string, string>();
    for (let i = 0; i < alphabet.length; i++) {
      map.set(alphabet[i], shuffled[i]);
    }
    
    return map;
  };

  // Paso 1: Sustitución polialfabética con clave
  const polyalphabeticSubstitution = (text: string, key: string, decrypt: boolean = false): string => {
    let result = '';
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const keyChar = key[i % key.length];
      const shift = keyChar.charCodeAt(0) % 26;
      const actualShift = decrypt ? -shift : shift;
      
      const code = char.charCodeAt(0);
      let newCode = code + actualShift;
      
      // Mantener el rango de caracteres ASCII imprimibles
      if (newCode > 126) newCode = 32 + (newCode - 127);
      if (newCode < 32) newCode = 126 - (32 - newCode);
      
      result += String.fromCharCode(newCode);
    }
    return result;
  };

  // Paso 2: Transposición por bloques
  const blockTransposition = (text: string, key: string, decrypt: boolean = false): string => {
    const blockSize = Math.max(3, key.length % 10 + 3);
    const blocks: string[] = [];
    
    // Dividir en bloques
    for (let i = 0; i < text.length; i += blockSize) {
      blocks.push(text.slice(i, i + blockSize));
    }
    
    if (blocks.length <= 1) return text;
    
    // Generar orden de permutación basado en la clave
    let seed = key.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const indices = blocks.map((_, i) => i);
    
    // Permutar índices
    for (let i = indices.length - 1; i > 0; i--) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      const j = seed % (i + 1);
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    
    // Aplicar o revertir permutación
    if (decrypt) {
      const reversed = new Array(blocks.length);
      for (let i = 0; i < indices.length; i++) {
        reversed[indices[i]] = blocks[i];
      }
      return reversed.join('');
    } else {
      return indices.map(i => blocks[i]).join('');
    }
  };

  // Paso 3: Sustitución con alfabeto personalizado
  const customAlphabetSubstitution = (text: string, key: string, decrypt: boolean = false): string => {
    const map = generateCustomAlphabet(key);
    
    if (decrypt) {
      // Invertir el mapeo
      const reverseMap = new Map<string, string>();
      map.forEach((value, key) => reverseMap.set(value, key));
      
      return text.split('').map(char => reverseMap.get(char) || char).join('');
    } else {
      return text.split('').map(char => map.get(char) || char).join('');
    }
  };

  const handleEncrypt = () => {
    if (!message || !key) {
      alert('Por favor ingresa un mensaje y una clave');
      return;
    }
    
    try {
      // Aplicar los tres pasos de encriptación
      let result = message;
      
      // Paso 1: Sustitución polialfabética
      result = polyalphabeticSubstitution(result, key, false);
      
      // Paso 2: Transposición por bloques
      result = blockTransposition(result, key, false);
      
      // Paso 3: Sustitución con alfabeto personalizado
      result = customAlphabetSubstitution(result, key, false);
      
      // Codificar en Base64 para mejor visualización
      result = btoa(result);
      
      setEncrypted(result);
      setDecrypted('');
    } catch (error) {
      alert('Error al encriptar: ' + error);
    }
  };

  const handleDecrypt = () => {
    if (!encrypted || !key) {
      alert('Por favor ingresa un texto encriptado y la clave correcta');
      return;
    }
    
    try {
      // Decodificar de Base64
      let result = atob(encrypted);
      
      // Aplicar los pasos inversos en orden reverso
      // Paso 3 inverso: Sustitución con alfabeto personalizado
      result = customAlphabetSubstitution(result, key, true);
      
      // Paso 2 inverso: Transposición por bloques
      result = blockTransposition(result, key, true);
      
      // Paso 1 inverso: Sustitución polialfabética
      result = polyalphabeticSubstitution(result, key, true);
      
      setDecrypted(result);
    } catch (error) {
      setDecrypted('Error: clave incorrecta o texto corrupto');
    }
  };

  return (
    <div className="bg-black border border-zinc-800 rounded-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-zinc-900 p-3 rounded-lg">
          <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Algoritmo Propio</h2>
          <p className="text-xs text-gray-500">Sustitución Polialfabética</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Mensaje</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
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
            className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
            placeholder="Tu clave secreta..."
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleEncrypt}
            className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 rounded-lg transition-all transform hover:scale-105"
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

        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
          <p className="text-xs text-gray-500">
            Combina sustitución, transposición y alfabeto personalizado.
          </p>
        </div>
      </div>
    </div>
  );
}
