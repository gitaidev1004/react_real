import React, { forwardRef } from 'react';
import styled from 'styled-components';

const Input = styled.input`
  width: 90%;
  padding: ${({theme}) => theme.space.sm};
  border: 1px solid ${({theme}) => theme.colors.neutral300};
  border-radius: ${({theme}) => theme.radii.sm};
  font-size: 16px;
  &:focus {
    outline: 3px solid rgba(11,116,255,0.15);
    border-color: ${({theme}) => theme.colors.primary700};
  }
  &[aria-invalid="true"] {
    border-color: ${({theme}) => theme.colors.danger};
  }
`;

const Error = styled.div`
  color: ${({theme}) => theme.colors.danger};
  font-size: 13px;
  margin-top: 6px;
`;

const Wrapper = styled.div`display:flex; flex-direction:column; gap:6px;`;

export default forwardRef(function TextInput(
  { id, label, value, onChange, placeholder, type='text', error, ...rest },
  ref
) {
  return (
    <Wrapper>
      {label && <label htmlFor={id}>{label}</label>}
      <Input
        id={id}
        ref={ref}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        type={type}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      {error && <Error id={`${id}-error`} role="alert">{error}</Error>}
    </Wrapper>
  );
});
