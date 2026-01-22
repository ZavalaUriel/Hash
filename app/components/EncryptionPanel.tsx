'use client';

import { useState } from 'react';
import SymmetricEncryption from './SymmetricEncryption';
import AsymmetricEncryption from './AsymmetricEncryption';
import HashFunction from './HashFunction';
import CustomSubstitutionCipher from './CustomSubstitutionCipher';

export default function EncryptionPanel() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <SymmetricEncryption />
      <AsymmetricEncryption />
      <CustomSubstitutionCipher />
      <HashFunction />
    </div>
  );
}
