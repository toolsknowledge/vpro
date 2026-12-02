// Small wrapper so every demo card looks the same
function Box({ title, type, children }) {
  return (
    <section className="ctx-box">
      <h2>
        {title} <span className="ctx-badge">{type}</span>
      </h2>
      {children}
    </section>
  )
}

export default Box
