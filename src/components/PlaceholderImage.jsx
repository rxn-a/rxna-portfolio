import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

export default function PlaceholderImage({
  src,
  alt,
  hintPath,
  label = 'Replace with your local image',
  objectFit = 'cover',
  style = {},
  className = ''
}) {
  const [failed, setFailed] = useState(false);

  if (!failed && src) {
    const base = import.meta.env.BASE_URL || './';
    const cleanSrc = src.startsWith('/') ? src.slice(1) : src;
    const resolvedSrc = encodeURI(`${base.endsWith('/') ? base : `${base}/`}${cleanSrc}`);

    return (
      <img
        src={resolvedSrc}
        alt={alt}
        className={className}
        style={{
          width: '100%',
          height: '100%',
          objectFit,
          display: 'block',
          backgroundColor: objectFit === 'contain' ? '#faf8ff' : undefined,
          ...style
        }}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className={`placeholder-box ${className}`} style={style}>
      <ImageIcon size={28} color="#6d28d9" />
      <strong style={{ marginTop: 8, fontSize: '0.88rem', color: '#1a1426' }}>{alt || label}</strong>
      <span style={{ fontSize: '0.78rem', marginTop: 4 }}>{label}</span>
      {hintPath && <code className="placeholder-path">{hintPath}</code>}
    </div>
  );
}
