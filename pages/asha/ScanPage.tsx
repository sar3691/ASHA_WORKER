
import React, { useState } from 'react';
import TopBar from '../../components/layout/TopBar';
import PageWrapper from '../../components/layout/PageWrapper';
import Card from '../../components/ui/Card';
import { CameraIcon } from '../../components/icons/Icons';

const ScanPage: React.FC = () => {
  const [cameraPermission, setCameraPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');

  const handleRequestPermission = () => {
    // This is a simulation. In a real app, you'd use browser/native APIs.
    // For this example, we'll just toggle the state.
    if (cameraPermission === 'prompt' || cameraPermission === 'denied') {
      setCameraPermission('granted');
    }
  };

  const CameraView = () => (
    <div className="w-full aspect-square bg-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full animate-pulse">
        {/* Mock scanning line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-green-400 shadow-[0_0_10px_green]" style={{ animation: 'scan 4s linear infinite' }}></div>
        <style>{`
          @keyframes scan {
            0% { transform: translateY(0); }
            100% { transform: translateY(100vh); }
          }
        `}</style>
      </div>
      <div className="w-3/4 h-3/4 border-4 border-dashed border-white/50 rounded-lg"></div>
      <p className="absolute bottom-4 text-white text-sm bg-black/50 px-2 py-1 rounded">Align QR code within the frame</p>
    </div>
  );

  const PermissionPrompt = () => (
    <Card className="text-center">
      <CameraIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
      <h2 className="text-xl font-bold mb-2">Enable Camera Access</h2>
      <p className="text-gray-600 mb-6">To scan patient QR codes, please allow ASHA Care to access your camera.</p>
      <button onClick={handleRequestPermission} className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg">
        Allow Camera
      </button>
    </Card>
  );

  return (
    <div>
      <TopBar title="Scan QR Code" />
      <PageWrapper>
        {cameraPermission === 'granted' ? <CameraView /> : <PermissionPrompt />}
      </PageWrapper>
    </div>
  );
};

export default ScanPage;
