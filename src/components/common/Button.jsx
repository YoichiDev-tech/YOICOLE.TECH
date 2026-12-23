function Button({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
}) {
  const classes = `yc-button yc-button--${variant} ${className}`;

  if (href) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type}>
      {children}
    </button>
  );
}

export default Button;