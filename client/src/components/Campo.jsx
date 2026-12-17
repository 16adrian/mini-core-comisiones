// Etiqueta + control. Si recibe hijos dibuja una lista desplegable; si no, un input.
export default function Campo({ etiqueta, children, ...props }) {
  return (
    <label className="campo">
      <span className="campo__etiqueta">{etiqueta}</span>
      {children
        ? <select className="campo__control" {...props}>{children}</select>
        : <input className="campo__control" {...props} />}
    </label>
  );
}
