const SplitText = ({ text, className = '', delay = 0 }) => {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span
          key={i}
          className="split-char"
          style={{ animationDelay: `${delay + i * 0.035}s` }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  )
}

export default SplitText