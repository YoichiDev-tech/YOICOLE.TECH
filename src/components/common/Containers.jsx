function Container({ children, className = "" }) {
  return (
    <div className={`yc-container ${className}`}>
      {children}
    </div>
  );
}

export default Container;