import { NavLink } from 'react-router-dom';

function Button({ to, href, children, className, ...props }) {
  const baseClass = 'button';
  const fullClass = className ? `${baseClass} ${className}` : baseClass;

  if (to) {
    return (
      <NavLink to={to} className={fullClass} {...props}>
        {children}
      </NavLink>
    );
  }

  if (href) {
    return (
      <a href={href} className={fullClass} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={fullClass} {...props}>
      {children}
    </button>
  );
}

export default Button;