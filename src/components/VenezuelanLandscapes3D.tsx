import React from 'react';

// Simplified 3D Background Component with CSS Animations
const VenezuelanLandscapes3D: React.FC = () => {
  return (
    <div 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        zIndex: -1,
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
        overflow: 'hidden'
      }}
    >
      {/* Venezuelan Mountains - Cone Shapes */}
      <div style={{
        position: 'absolute',
        top: '15%',
        left: '8%',
        width: '0',
        height: '0',
        borderLeft: '50px solid transparent',
        borderRight: '50px solid transparent',
        borderBottom: '100px solid #4a5568',
        animation: 'float 8s ease-in-out infinite',
        filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3))'
      }} />
      
      {/* Venezuelan Ocean - Blue Plane */}
      <div style={{
        position: 'absolute',
        top: '45%',
        right: '12%',
        width: '120px',
        height: '80px',
        background: 'linear-gradient(45deg, #1e40af, #3b82f6)',
        borderRadius: '10px',
        animation: 'float 10s ease-in-out infinite 1s',
        boxShadow: '0 10px 30px rgba(30, 64, 175, 0.4)',
        opacity: 0.8
      }} />
      
      {/* Venezuelan River - Cylinder-like */}
      <div style={{
        position: 'absolute',
        top: '25%',
        left: '45%',
        width: '20px',
        height: '120px',
        background: 'linear-gradient(to bottom, #0ea5e9, #06b6d4)',
        borderRadius: '10px',
        animation: 'float 7s ease-in-out infinite 2s',
        boxShadow: '0 10px 30px rgba(14, 165, 233, 0.4)'
      }} />
      
      {/* Venezuelan Hills - Green Spheres */}
      <div style={{
        position: 'absolute',
        top: '35%',
        right: '35%',
        width: '100px',
        height: '100px',
        background: 'radial-gradient(circle, #22c55e, #16a34a)',
        borderRadius: '50%',
        animation: 'float 9s ease-in-out infinite 3s',
        boxShadow: '0 10px 30px rgba(34, 197, 94, 0.4)'
      }} />
      
      {/* Venezuelan Desert - Orange Sphere */}
      <div style={{
        position: 'absolute',
        top: '65%',
        left: '25%',
        width: '90px',
        height: '90px',
        background: 'radial-gradient(circle, #f59e0b, #d97706)',
        borderRadius: '50%',
        animation: 'float 11s ease-in-out infinite 4s',
        boxShadow: '0 10px 30px rgba(245, 158, 11, 0.4)'
      }} />
      
      {/* Venezuelan Forest - Green Sphere */}
      <div style={{
        position: 'absolute',
        top: '55%',
        left: '70%',
        width: '110px',
        height: '110px',
        background: 'radial-gradient(circle, #16a34a, #15803d)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite 5s',
        boxShadow: '0 10px 30px rgba(22, 163, 74, 0.4)'
      }} />
      
      {/* Additional Floating Elements */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '60%',
        width: '60px',
        height: '60px',
        background: 'radial-gradient(circle, #8b5cf6, #7c3aed)',
        borderRadius: '50%',
        animation: 'float 12s ease-in-out infinite 6s',
        boxShadow: '0 10px 30px rgba(139, 92, 246, 0.4)'
      }} />
      
      <div style={{
        position: 'absolute',
        top: '75%',
        right: '20%',
        width: '70px',
        height: '70px',
        background: 'radial-gradient(circle, #ec4899, #db2777)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite 7s',
        boxShadow: '0 10px 30px rgba(236, 72, 153, 0.4)'
      }} />
      
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '75%',
        width: '50px',
        height: '50px',
        background: 'radial-gradient(circle, #06b6d4, #0891b2)',
        borderRadius: '50%',
        animation: 'float 9s ease-in-out infinite 8s',
        boxShadow: '0 10px 30px rgba(6, 182, 212, 0.4)'
      }} />
      
      {/* Background Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: '4px',
            height: '4px',
            background: 'rgba(255, 255, 255, 0.6)',
            borderRadius: '50%',
            animation: `twinkle ${3 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 2}s`,
            boxShadow: '0 0 10px rgba(255, 255, 255, 0.8)'
          }}
        />
      ))}
      
      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
        
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  );
};

export default VenezuelanLandscapes3D;
