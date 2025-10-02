import React from 'react';
import styled, { css } from 'styled-components';

const sizeStyles = {
  sm: css`padding: 6px 10px; font-size: 14px;`,
  md: css`padding: 10px 16px; font-size: 16px;`,
  lg: css`padding: 14px 20px; font-size: 18px;`
};

const variantStyles = {
  primary: css`
    background: ${({theme}) => theme.colors.primary};
    color: white;
    &:hover { background: ${({theme}) => theme.colors.primary700}; }
  `,
  ghost: css`
    background: transparent;
    border: 1px solid ${({theme}) => theme.colors.primary};
    color: ${({theme}) => theme.colors.primary};
  `
};

const StyledButton = styled.button`
  display:inline-flex;
  gap:8px;
  align-items:center;
  border-radius: ${({theme}) => theme.radii.sm};
  border: none;
  cursor: pointer;
  ${(p) => sizeStyles[p.size || 'md']}
  ${(p) => variantStyles[p.variant || 'primary']}
  ${(p) => p.disabled && `opacity:0.6; cursor:not-allowed;`}
`;

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  ...rest
}) {
  return (
    <StyledButton
      variant={variant}
      size={size}
      disabled={disabled || loading}
      aria-disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <span aria-hidden>⏳</span>}
      <span>{children}</span>
    </StyledButton>
  );
}
