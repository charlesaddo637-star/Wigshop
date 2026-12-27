import './Image.css'

function Image({ id, className = '', alt, style }) {
  return (
    <img
      className={className ? `store-image ${className}` : 'store-image'}
      src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`}
      alt={alt}
      style={style}
      loading="lazy"
    />
  )
}

export default Image
