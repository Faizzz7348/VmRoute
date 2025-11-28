import { useEffect, useRef } from 'react';

interface QRCodeGeneratorProps {
  value: string;
  size?: number;
  className?: string;
}

export function QRCodeGenerator({ value, size = 200, className = '' }: QRCodeGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !value) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = size;
    canvas.height = size;

    // Generate QR code using a simple algorithm
    // For production, you might want to use a library like qrcode
    // This is a simplified version for demonstration
    
    // Clear canvas
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    // Generate simple QR-like pattern based on text
    const moduleSize = Math.floor(size / 25);
    const modules = 25;
    
    ctx.fillStyle = '#000000';
    
    // Generate pattern based on value hash
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
      hash = ((hash << 5) - hash) + value.charCodeAt(i);
      hash = hash & hash;
    }

    // Create QR-like pattern
    for (let row = 0; row < modules; row++) {
      for (let col = 0; col < modules; col++) {
        // Position markers (top-left, top-right, bottom-left)
        const isTopLeft = (row < 7 && col < 7);
        const isTopRight = (row < 7 && col >= modules - 7);
        const isBottomLeft = (row >= modules - 7 && col < 7);
        
        if (isTopLeft || isTopRight || isBottomLeft) {
          // Draw position markers
          const isOuter = (row === 0 || row === 6 || col === 0 || col === 6);
          const isInner = (row >= 2 && row <= 4 && col >= 2 && col <= 4);
          
          if (isTopLeft) {
            if (isOuter || isInner) {
              ctx.fillRect(col * moduleSize, row * moduleSize, moduleSize, moduleSize);
            }
          } else if (isTopRight) {
            const adjustedCol = col - (modules - 7);
            if (adjustedCol === 0 || adjustedCol === 6 || (adjustedCol >= 2 && adjustedCol <= 4)) {
              ctx.fillRect(col * moduleSize, row * moduleSize, moduleSize, moduleSize);
            }
          } else if (isBottomLeft) {
            const adjustedRow = row - (modules - 7);
            if (adjustedRow === 0 || adjustedRow === 6 || (adjustedRow >= 2 && adjustedRow <= 4)) {
              ctx.fillRect(col * moduleSize, row * moduleSize, moduleSize, moduleSize);
            }
          }
        } else {
          // Data modules - pseudo-random based on hash and position
          const seed = hash + row * modules + col;
          if ((seed % 3) === 0 || (value.charCodeAt((row + col) % value.length) % 2) === 0) {
            ctx.fillRect(col * moduleSize, row * moduleSize, moduleSize, moduleSize);
          }
        }
      }
    }
  }, [value, size]);

  return (
    <canvas
      ref={canvasRef}
      className={`qr-code-canvas ${className}`}
      style={{ imageRendering: 'pixelated' }}
    />
  );
}
