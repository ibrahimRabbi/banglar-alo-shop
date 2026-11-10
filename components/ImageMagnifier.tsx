'use client';
import React, { useState, useRef, useEffect } from 'react';

interface ImageMagnifierProps {
  imageRef?: React.RefObject<HTMLImageElement | null>;
  imageSrc: string;
  altText?: string;
}

export default function ImageMagnifier({ imageRef, imageSrc, altText = 'product view' }: ImageMagnifierProps) {
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [magnifierPosition, setMagnifierPosition] = useState({ x: 0, y: 0 });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [imageDimensions, setImageDimensions] = useState({ width: 600, height: 650 });
  const containerRef = useRef<HTMLDivElement>(null);

  const magnifierSize = 190;
  const zoomLevel = 2.4;

  useEffect(() => {
    const img = containerRef.current?.querySelector('img');
    if (!img) return;
    const checkDimensions = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        setImageDimensions({ width: img.naturalWidth, height: img.naturalHeight });
      }
    };
    if (img.complete) {
      checkDimensions();
    } else {
      img.addEventListener('load', checkDimensions);
      return () => img.removeEventListener('load', checkDimensions);
    }
  }, [imageSrc]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const img = containerRef.current?.querySelector('img');
    if (!img) return;
    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCursorPosition({ x: e.clientX, y: e.clientY });
    setMagnifierPosition({
      x: Math.max(0, Math.min(100, (x / rect.width) * 100)),
      y: Math.max(0, Math.min(100, (y / rect.height) * 100)),
    });
  };

  const bgX = (magnifierPosition.x / 100) * (imageDimensions.width * zoomLevel - imageDimensions.width);
  const bgY = (magnifierPosition.y / 100) * (imageDimensions.height * zoomLevel - imageDimensions.height);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[520px] sm:h-[600px] xl:h-[660px] bg-zinc-100 cursor-crosshair overflow-hidden"
      onMouseEnter={() => setShowMagnifier(true)}
      onMouseLeave={() => setShowMagnifier(false)}
      onMouseMove={handleMouseMove}
    >
      <img
        src={imageSrc}
        alt={altText}
        className="w-full h-full object-cover select-none"
        ref={imageRef as React.RefObject<HTMLImageElement>}
        referrerPolicy="no-referrer"
      />

      {showMagnifier && (
        <div
          className="fixed border-4 border-white rounded-full shadow-2xl pointer-events-none z-50 overflow-hidden bg-white hidden lg:block"
          style={{
            width: `${magnifierSize}px`,
            height: `${magnifierSize}px`,
            left: `${cursorPosition.x - magnifierSize / 2}px`,
            top: `${cursorPosition.y - magnifierSize - 16}px`,
            // url("...") quote kora must: data URI-te ( ) thake, quote chhara CSS bhenge jay
            backgroundImage: `url("${imageSrc}")`,
            backgroundSize: `${imageDimensions.width * zoomLevel}px ${imageDimensions.height * zoomLevel}px`,
            backgroundPosition: `-${bgX}px -${bgY}px`,
            backgroundRepeat: 'no-repeat',
          }}
        />
      )}
    </div>
  );
}