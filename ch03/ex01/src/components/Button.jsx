import React from 'react';
import styled, { css } from 'styled-components';

const sizes = {
  sm: css`padding: 6px 10px; font-size: ${p => p.theme.fonts.sizes.sm};`,
  md: css`padding: 8px 14px; font-size: ${p => p.theme.fonts.sizes.md};`,
  lg: css`padding: 12px 18px; font-size: ${p => p.theme.fonts.sizes.lg};`
};

const variants = {
  primary: css`background: ${p => p.theme.colors.primary}; color: white; &:hover{ filter: brightness(0.95); }`,
  secondary: css`background: ${p => p.theme.colors.secondary}; color: white;`,
  ghost: css`background: transparent; color: ${p => p.theme.colors.primary}; border:1px solid ${p => p.theme.colors.primary};`
};

const StyledButton = styled.button`
  border:0;
  border-radius: ${p => p.theme.radius.md}px;
  cursor:pointer;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  ${p => sizes[p.size || 'md']};
  ${p => variants[p.variant || 'primary']};
  opacity: ${p => (p.disabled ? 0.6 : 1)};
  pointer-events: ${p => (p.disabled ? 'none' : 'auto')};
  &[aria-busy="true"]{ cursor: progress; }
`;

export default function Button({ children, variant='primary', size='md', loading=false, disabled=false, ...rest }){
  return (
    <StyledButton variant={variant} size={size} disabled={disabled} aria-busy={loading} {...rest}>
      {loading ? '로딩...' : children}
    </StyledButton>
  );
}
