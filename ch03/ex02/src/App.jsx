import React from 'react';
import LoginFormReducer from './examples/LoginFormReducer';
import { Container } from './components/ui/Layout';
import Card from './components/ui/Card';

export default function App(){
  return (
    <Container>
      <Card header="로그인">
        <LoginFormReducer />
      </Card>
    </Container>
  );
}
