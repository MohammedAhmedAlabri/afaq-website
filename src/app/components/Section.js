import { Container } from './Container';

const Section = ({ 
  children, 
  containerSize = 'lg',
  className = '',
  containerClassName = '',
  background = 'default',
  padding = 'default',
  rounded = false,
  as: Component = 'section',
  ...props 
}) => {
  // Background variants
  const backgroundVariants = {
    default: 'bg-gray-50',
    white: 'bg-white',
    blue: 'bg-[#061826]',
    transparent: 'bg-transparent'
  };

  // Padding variants
  const paddingVariants = {
    none: '',
    sm: 'py-12',
    default: 'py-20',
    lg: 'py-24',
    xl: 'py-32'
  };

  const sectionClasses = [
    backgroundVariants[background],
    paddingVariants[padding],
    className
  ].filter(Boolean).join(' ');

  return (
    <Component className={sectionClasses} {...props}>
      <Container 
        size={containerSize}
        className={containerClassName}
        rounded={rounded}
      >
        {children}
      </Container>
    </Component>
  );
};

export default Section;
