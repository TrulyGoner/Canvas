import './icon.scss';

interface IconProps {
  name: string;
  size?: number;
}

export function Icon({ name, size = 24 }: IconProps) {
  return (
  <img
    className="icon"
    src={`/${name}.svg`}
    alt={name}
    width={size}
    height={size}
  />
  );
}
