import React from 'react';
import styled from 'styled-components';

const Wrap = styled.div`
  min-height: 100vh;
  display:flex;
  align-items:center;
  justify-content:center;
  padding: 24px;
`;

export const Container = ({ children }) => <Wrap>{children}</Wrap>;

export default Container;
