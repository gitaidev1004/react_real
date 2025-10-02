import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import './Button.css';

const StyledButton = styled.button`
  padding: 8px 16px;
  margin: 4px 2px;
  font-size: 16px;
  border: ${({ variant }) => (variant === 'primary' ? 'none' : '1px solid #ccc')};
  background-color: ${({ variant }) =>
    variant === 'primary' ? '#007bff' : '#f0f0f0'};
  color: ${({ variant }) => (variant === 'primary' ? '#fff' : '#000')};
  cursor: pointer;
  &:hover {
    opacity: 0.9;
  }
`;

export default function Button({ children, variant, className }) {
  return (
    <StyledButton variant={variant} className={className}>
      {children}
    </StyledButton>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.string,
  className: PropTypes.string,
};

Button.defaultProps = {
  variant: 'default',
  className: '',
};

/*
import React from 'react';          // React import 필요
import PropTypes from 'prop-types';
import './Button.css';

export default function Button({ children, variant, className }) {
  return (
    <button className={`${variant} ${className}`}>
      {children}
    </button>
  );
}

// PropTypes 정의
Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.string,
  className: PropTypes.string,
};

// 기본 props
Button.defaultProps = {
  variant: 'default',
  className: '',
};
*/