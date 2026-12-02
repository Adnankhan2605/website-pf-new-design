import React from 'react';
import { BottleVolume, Product } from '../types';

interface LuxuryBottleProps {
  product: Product;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showPedestal?: boolean;
  className?: string;
  volume?: BottleVolume;
}

export const LuxuryBottle: React.FC<LuxuryBottleProps> = ({
  product,
  size = 'md',
  showPedestal = true,
  className = '',
  volume
}) => {
  if (!product) {
    return null;
  }

  const visualStyle = product.visualStyle || {
    liquidColor: '#C59B4E',
    bottleTint: 'rgba(197, 155, 78, 0.25)',
    accentColor: '#C59B4E',
    capStyle: 'matte-black',
    themeMode: 'dark'
  };
  const name = product.name || 'HOUSE OF EM5';
  const concentration = product.concentration || 'Eau De Parfum';
  const format = product.format || 'Perfume Spray';
  const activeVolume = volume || product.defaultVolume || '50 ml';

  // Clean display name on label (strip "| Eau De Parfum", "50ml Perfume Spray", etc.)
  const cleanTitle = name
    .split('|')[0]
    .replace('50ml Perfume Spray', '')
    .replace('(4 × 15ml)', '')
    .trim();

  const dimensions = {
    xs: { width: 44, height: 56 },
    sm: { width: 84, height: 108 },
    md: { width: 175, height: 222 },
    lg: { width: 265, height: 340 },
    xl: { width: 335, height: 430 }
  }[size];

  const heightScale = activeVolume === '100 ml' ? 1.07 : 1.0;
  const widthScale = activeVolume === '100 ml' ? 1.05 : 1.0;
  const uniqueId = `${product.id}-${size}-${activeVolume}`.replace(/[^a-zA-Z0-9-_]/g, '');

  const capStops =
    visualStyle.capStyle === 'brushed-gold'
      ? [
          { offset: '0%', color: '#8F6A24' },
          { offset: '30%', color: '#DFBD69' },
          { offset: '55%', color: '#F6E2A5' },
          { offset: '80%', color: '#C59B4E' },
          { offset: '100%', color: '#785518' }
        ]
      : visualStyle.capStyle === 'silver'
      ? [
          { offset: '0%', color: '#71717A' },
          { offset: '30%', color: '#D4D4D8' },
          { offset: '55%', color: '#FAFAFA' },
          { offset: '80%', color: '#A1A1AA' },
          { offset: '100%', color: '#52525B' }
        ]
      : [
          { offset: '0%', color: '#111111' },
          { offset: '30%', color: '#262626' },
          { offset: '55%', color: '#3F3F46' },
          { offset: '80%', color: '#1F1F23' },
          { offset: '100%', color: '#09090B' }
        ];

  // 1. Solid Perfume or Beard Balm Round Tin
  if (format === 'Solid Perfume' || format === 'Beard Balm') {
    return (
      <div className={`relative flex items-center justify-center select-none ${className}`}>
        <div
          className="absolute inset-0 rounded-full blur-2xl opacity-15 pointer-events-none"
          style={{ backgroundColor: visualStyle.liquidColor }}
        />
        <svg
          width={dimensions.width}
          height={dimensions.height}
          viewBox="0 0 300 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            width: `${dimensions.width}px`,
            height: `${dimensions.height}px`,
            maxWidth: '100%',
            maxHeight: '100%'
          }}
          className="relative drop-shadow-md transition-transform duration-500 shrink-0"
        >
          <defs>
            <linearGradient id={`tin-grad-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2A2A2E" />
              <stop offset="45%" stopColor="#141416" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
            <linearGradient id={`tin-rim-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8F6A24" />
              <stop offset="50%" stopColor="#E6C674" />
              <stop offset="100%" stopColor="#8F6A24" />
            </linearGradient>
          </defs>
          {showPedestal && (
            <ellipse cx="150" cy="312" rx="95" ry="15" fill="#111111" fillOpacity="0.2" />
          )}
          <circle
            cx="150"
            cy="195"
            r="102"
            fill={`url(#tin-grad-${uniqueId})`}
            stroke={`url(#tin-rim-${uniqueId})`}
            strokeWidth="3"
          />
          <circle
            cx="150"
            cy="195"
            r="88"
            fill="#18181B"
            stroke="#C59B4E"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <circle cx="150" cy="195" r="76" fill="#FFFFFF" />
          <text
            x="150"
            y="162"
            textAnchor="middle"
            fill="#111111"
            fontFamily="system-ui, sans-serif"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="2.8"
          >
            HOUSE OF EM5
          </text>
          <line x1="110" y1="172" x2="190" y2="172" stroke="#C59B4E" strokeWidth="0.9" />
          <text
            x="150"
            y="198"
            textAnchor="middle"
            fill="#111111"
            fontFamily="Georgia, serif"
            fontSize="14"
            fontWeight="700"
          >
            {cleanTitle.length > 16 ? cleanTitle.substring(0, 15) + '..' : cleanTitle}
          </text>
          <text
            x="150"
            y="218"
            textAnchor="middle"
            fill="#8F6A24"
            fontFamily="system-ui, sans-serif"
            fontSize="7.5"
            fontWeight="600"
            letterSpacing="1.8"
          >
            {format.toUpperCase()}
          </text>
          <text
            x="150"
            y="240"
            textAnchor="middle"
            fill="#666666"
            fontFamily="system-ui, sans-serif"
            fontSize="6.5"
            letterSpacing="1.2"
          >
            ALCOHOL-FREE · {activeVolume}
          </text>
        </svg>
      </div>
    );
  }

  // 2. Scented Candle Jar
  if (format === 'Candles') {
    return (
      <div className={`relative flex items-center justify-center select-none ${className}`}>
        <svg
          width={dimensions.width}
          height={dimensions.height}
          viewBox="0 0 300 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            width: `${dimensions.width}px`,
            height: `${dimensions.height}px`,
            maxWidth: '100%',
            maxHeight: '100%'
          }}
          className="relative drop-shadow-md transition-transform duration-500 shrink-0"
        >
          {showPedestal && (
            <ellipse cx="150" cy="340" rx="95" ry="14" fill="#111111" fillOpacity="0.2" />
          )}
          {/* Flame Dual Wicks */}
          <path d="M125 90 Q125 68 130 82 Q132 95 125 95 Z" fill="#F59E0B" />
          <path d="M175 90 Q175 68 180 82 Q182 95 175 95 Z" fill="#F59E0B" />
          <line x1="127" y1="94" x2="127" y2="108" stroke="#27272A" strokeWidth="2.5" />
          <line x1="177" y1="94" x2="177" y2="108" stroke="#27272A" strokeWidth="2.5" />
          {/* Matte Obsidian Amber Glass Tumbler */}
          <rect x="68" y="106" width="164" height="224" rx="8" fill="#18181B" stroke="#C59B4E" strokeWidth="1.5" />
          <rect x="78" y="148" width="144" height="128" rx="2" fill="#FFFFFF" stroke="#C59B4E" strokeWidth="1" />
          <text x="150" y="175" textAnchor="middle" fill="#111111" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="700" letterSpacing="2.5">
            HOUSE OF EM5
          </text>
          <line x1="112" y1="186" x2="188" y2="186" stroke="#C59B4E" strokeWidth="0.8" />
          <text x="150" y="214" textAnchor="middle" fill="#111111" fontFamily="Georgia, serif" fontSize="13" fontWeight="700">
            {cleanTitle.length > 15 ? cleanTitle.substring(0, 14) + '..' : cleanTitle}
          </text>
          <text x="150" y="236" textAnchor="middle" fill="#8F6A24" fontFamily="system-ui, sans-serif" fontSize="7" fontWeight="600" letterSpacing="1.6">
            SOY WAX CANDLE
          </text>
          <text x="150" y="258" textAnchor="middle" fill="#666666" fontFamily="system-ui, sans-serif" fontSize="6">
            HAND POURED · {activeVolume}
          </text>
        </svg>
      </div>
    );
  }

  // 3. Discovery Set or Order Samples Box
  if (format === 'Discovery Set' || format === 'Order Samples') {
    return (
      <div className={`relative flex items-center justify-center select-none ${className}`}>
        <svg
          width={dimensions.width}
          height={dimensions.height}
          viewBox="0 0 300 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            width: `${dimensions.width}px`,
            height: `${dimensions.height}px`,
            maxWidth: '100%',
            maxHeight: '100%'
          }}
          className="relative drop-shadow-md transition-transform duration-500 shrink-0"
        >
          {showPedestal && (
            <ellipse cx="150" cy="340" rx="112" ry="14" fill="#111111" fillOpacity="0.22" />
          )}
          <rect x="34" y="88" width="232" height="232" rx="4" fill="#141416" stroke="#C59B4E" strokeWidth="1.5" />
          <rect x="44" y="98" width="212" height="212" rx="2" fill="#1E1E22" />

          <text x="150" y="128" textAnchor="middle" fill="#E6C674" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="700" letterSpacing="3.2">
            HOUSE OF EM5
          </text>
          <text x="150" y="144" textAnchor="middle" fill="#A1A1AA" fontFamily="Georgia, serif" fontSize="9" fontStyle="italic">
            {format === 'Order Samples' ? 'Sample Vial Kit · 5 × 2ml' : 'Discovery Set · 4 × 15ml'}
          </text>

          {[
            { x: 64, color: '#D97706', label: 'TYGAR' },
            { x: 108, color: '#3E2723', label: 'PATCHOULI' },
            { x: 152, color: '#4A3B32', label: 'OUD' },
            { x: 196, color: '#4A2511', label: 'VANILLA' }
          ].map((vial, idx) => (
            <g key={idx}>
              <rect x={vial.x + 8} y="168" width="18" height="16" rx="1.5" fill="#111111" stroke="#C59B4E" strokeWidth="0.7" />
              <rect x={vial.x} y="184" width="34" height="106" rx="3" fill={vial.color} stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
              <rect x={vial.x + 3} y="210" width="28" height="52" rx="1" fill="#FAFAFA" />
              <text x={vial.x + 17} y="238" textAnchor="middle" fill="#111111" fontFamily="system-ui, sans-serif" fontSize="4.6" fontWeight="700">
                {vial.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 4. Slender Elixir / Perfume Roll-On / Car Perfume Diffuser
  if (format === 'Elixir Series' || format === 'Perfume Roll-Ons' || format === 'Car Perfume') {
    return (
      <div className={`relative flex items-center justify-center select-none ${className}`}>
        <div
          className="absolute inset-0 rounded-full blur-2xl opacity-15 pointer-events-none"
          style={{ backgroundColor: visualStyle.liquidColor }}
        />
        <svg
          width={dimensions.width}
          height={dimensions.height}
          viewBox="0 0 300 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            width: `${dimensions.width}px`,
            height: `${dimensions.height}px`,
            maxWidth: '100%',
            maxHeight: '100%'
          }}
          className="relative drop-shadow-md transition-transform duration-500 shrink-0"
        >
          <defs>
            <linearGradient id={`elixir-cap-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              {capStops.map((stop, i) => (
                <stop key={i} offset={stop.offset} stopColor={stop.color} />
              ))}
            </linearGradient>
            <linearGradient id={`elixir-liq-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={visualStyle.liquidColor} stopOpacity="0.92" />
              <stop offset="100%" stopColor="#111111" stopOpacity="0.92" />
            </linearGradient>
          </defs>
          {showPedestal && (
            <ellipse cx="150" cy="355" rx="68" ry="12" fill="#111111" fillOpacity="0.22" />
          )}
          {format === 'Car Perfume' && (
            <path d="M135 55 C135 12, 165 12, 165 55" stroke="#8F6A24" strokeWidth="3" fill="none" />
          )}
          <rect
            x="114"
            y="48"
            width="72"
            height="58"
            rx="5"
            fill={format === 'Car Perfume' ? '#8B5A2B' : `url(#elixir-cap-${uniqueId})`}
            stroke="#C59B4E"
            strokeWidth="0.7"
          />
          <rect x="94" y="108" width="112" height="236" rx="14" fill="#FFFFFF" fillOpacity="0.1" stroke="#D4D4D8" strokeWidth="1.5" />
          <rect x="102" y="122" width="96" height="208" rx="8" fill={`url(#elixir-liq-${uniqueId})`} />
          <rect x="106" y="164" width="88" height="122" rx="2" fill="#FFFFFF" stroke="#C59B4E" strokeWidth="1.2" />
          <text x="150" y="185" textAnchor="middle" fill="#111111" fontFamily="system-ui, sans-serif" fontSize="6.5" fontWeight="700" letterSpacing="2">
            HOUSE OF EM5
          </text>
          <line x1="122" y1="194" x2="178" y2="194" stroke="#C59B4E" strokeWidth="0.7" />
          <text x="150" y="218" textAnchor="middle" fill="#111111" fontFamily="Georgia, serif" fontSize="10" fontWeight="700">
            {cleanTitle.length > 14 ? cleanTitle.substring(0, 13) + '..' : cleanTitle}
          </text>
          <text x="150" y="242" textAnchor="middle" fill="#8F6A24" fontFamily="system-ui, sans-serif" fontSize="6" fontWeight="600" letterSpacing="1.2">
            {format.toUpperCase()}
          </text>
          <text x="150" y="268" textAnchor="middle" fill="#666666" fontFamily="system-ui, sans-serif" fontSize="6">
            {activeVolume}
          </text>
        </svg>
      </div>
    );
  }

  // 5. Standard Perfume Spray / Private Blends / Hair & Body Mist Flacon
  const isPrivateBlend = format === 'Private Blends';

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <div
        className="absolute inset-0 rounded-full blur-xl opacity-15 pointer-events-none transition-all duration-700"
        style={{
          backgroundColor: visualStyle.liquidColor,
          transform: 'scale(0.72) translateY(10%)'
        }}
      />

      <svg
        width={dimensions.width * widthScale}
        height={dimensions.height * heightScale}
        viewBox="0 0 300 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: `${dimensions.width * widthScale}px`,
          height: `${dimensions.height * heightScale}px`,
          maxWidth: '100%',
          maxHeight: '100%'
        }}
        className="relative drop-shadow-md transition-transform duration-500 shrink-0"
      >
        <defs>
          <linearGradient id={`cap-grad-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            {capStops.map((stop, i) => (
              <stop key={i} offset={stop.offset} stopColor={stop.color} />
            ))}
          </linearGradient>

          <linearGradient id={`liquid-grad-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={visualStyle.liquidColor} stopOpacity="0.92" />
            <stop offset="50%" stopColor={visualStyle.liquidColor} stopOpacity="0.82" />
            <stop offset="100%" stopColor="#111111" stopOpacity="0.92" />
          </linearGradient>

          <linearGradient id={`glass-reflection-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.0" />
            <stop offset="90%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
          </linearGradient>

          <radialGradient id={`shadow-${uniqueId}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#111111" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#111111" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#111111" stopOpacity="0" />
          </radialGradient>
        </defs>

        {showPedestal && (
          <ellipse cx="150" cy="360" rx="95" ry="14" fill={`url(#shadow-${uniqueId})`} />
        )}

        {/* Atomizer Neck */}
        <rect x="136" y="76" width="28" height="16" rx="2" fill="#C59B4E" />
        <rect x="133" y="88" width="34" height="5" rx="1" fill="#8F6A24" />

        {/* Heavy Glass Silhouette */}
        <rect
          x="64"
          y="92"
          width="172"
          height="258"
          rx="6"
          fill="#FFFFFF"
          fillOpacity="0.14"
          stroke="#D4D4D8"
          strokeWidth="1.5"
        />
        <rect x="76" y="104" width="148" height="232" rx="3" fill={visualStyle.bottleTint} />
        <rect x="79" y="116" width="142" height="218" rx="2" fill={`url(#liquid-grad-${uniqueId})`} />

        {/* Dip Tube */}
        <rect x="148" y="92" width="3.5" height="240" rx="1.5" fill="#FFFFFF" opacity="0.22" />

        {/* Thick Glass Base */}
        <rect x="64" y="336" width="172" height="14" rx="2" fill="#FFFFFF" fillOpacity="0.22" />

        {/* Signature HOUSE OF EM5 Label */}
        <rect
          x="86"
          y="154"
          width="128"
          height="134"
          rx="2"
          fill={isPrivateBlend ? '#111111' : '#FFFFFF'}
          stroke="#C59B4E"
          strokeWidth="1.4"
        />
        <rect
          x="91"
          y="159"
          width="118"
          height="124"
          rx="1"
          fill="none"
          stroke="#C59B4E"
          strokeOpacity="0.45"
          strokeWidth="0.7"
        />

        <text
          x="150"
          y="181"
          textAnchor="middle"
          fill={isPrivateBlend ? '#E6C674' : '#111111'}
          fontFamily="system-ui, sans-serif"
          fontSize="7"
          fontWeight="700"
          letterSpacing="2.4"
        >
          HOUSE OF EM5
        </text>

        <line x1="114" y1="191" x2="186" y2="191" stroke="#C59B4E" strokeWidth="0.7" />

        <text
          x="150"
          y="221"
          textAnchor="middle"
          fill={isPrivateBlend ? '#FFFFFF' : '#111111'}
          fontFamily="Georgia, serif"
          fontSize="13.5"
          fontWeight="700"
          letterSpacing="0.4"
        >
          {cleanTitle.length > 15 ? cleanTitle.substring(0, 14) + '..' : cleanTitle}
        </text>

        <text
          x="150"
          y="243"
          textAnchor="middle"
          fill="#C59B4E"
          fontFamily="system-ui, sans-serif"
          fontSize="6.5"
          fontWeight="600"
          letterSpacing="1.4"
        >
          {concentration.toUpperCase()}
        </text>

        <text
          x="150"
          y="267"
          textAnchor="middle"
          fill={isPrivateBlend ? '#A1A1AA' : '#666666'}
          fontFamily="system-ui, sans-serif"
          fontSize="6"
          letterSpacing="1.2"
        >
          {activeVolume.toUpperCase()}
        </text>

        {/* Glass Reflections */}
        <rect x="68" y="96" width="164" height="248" rx="4" fill={`url(#glass-reflection-${uniqueId})`} pointerEvents="none" />

        {/* Cylindrical Cap */}
        <rect
          x="114"
          y="22"
          width="72"
          height="54"
          rx="3"
          fill={`url(#cap-grad-${uniqueId})`}
          stroke="#C59B4E"
          strokeOpacity="0.4"
          strokeWidth="0.8"
        />
        <text
          x="150"
          y="53"
          textAnchor="middle"
          fill={visualStyle.capStyle === 'brushed-gold' || visualStyle.capStyle === 'silver' ? '#111111' : '#C59B4E'}
          fontFamily="system-ui, sans-serif"
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.8"
        >
          EM5
        </text>
      </svg>
    </div>
  );
};
