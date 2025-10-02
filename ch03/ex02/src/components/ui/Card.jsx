import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  background: white;
  border-radius: ${({theme}) => theme.radii.md};
  box-shadow: 0 1px 6px rgba(16,24,40,0.08);
  border: 1px solid #e6e9ee;
  overflow: hidden;
  max-width:480px;
  margin: 20px auto;
`;

const Header = styled.div`padding: 16px; border-bottom: 1px solid #f3f4f6; font-weight:600;`;
const Body = styled.div`padding: 16px;`;
const Footer = styled.div`padding: 12px; border-top: 1px solid #f3f4f6; background: #fafafa;`;

export default function Card({ header, footer, children }) {
  return (
    <Container role="region" aria-label={header || 'card'}>
      {header && <Header>{header}</Header>}
      <Body>{children}</Body>
      {footer && <Footer>{footer}</Footer>}
    </Container>
  );
}
