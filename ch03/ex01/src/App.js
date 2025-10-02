import React from 'react';
import { ThemeProvider } from 'styled-components';
import theme from './styles/theme';
import './styles/global.css';
import Button from './components/Button';
import ButtonModule from './components/ButtonModule';
import TextInput from './components/TextInput';
import Card from './components/Card';

export default function App(){
  return (
    <ThemeProvider theme={theme}>
      <div style={{ padding: 24, fontFamily: theme.fonts.body, background: theme.colors.bg, minHeight: '100vh' }}>
        <header style={{ maxWidth: 1200, margin: '0 auto 24px' }}>
          <h1>ex03 — Design Tokens & Components Demo</h1>
          <p style={{ color: 'var(--neutral-700)' }}>Tokens → CSS variables → ThemeProvider → styled-components / CSS Modules</p>
        </header>
        <main style={{ maxWidth: 1100, margin: '0 auto' }}>
          <section style={{ display:'grid', gap:16 }}>
            <Card header="Buttons">
              <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
                <Button variant="primary" size="md">Primary</Button>
                <Button variant="secondary" size="md">Secondary</Button>
                <Button variant="ghost" size="md">Ghost</Button>
                <ButtonModule variant="primary" size="lg">CSSModule Primary</ButtonModule>
              </div>
            </Card>

            <Card header="Inputs and Form">
              <TextInput id="name" label="이름" required placeholder="홍길동" />
              <TextInput id="email" label="이메일" placeholder="name@example.com" />
            </Card>

            <Card header="Token preview">
              <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify({ tokens: 'see src/design-tokens.json' }, null, 2)}</pre>
            </Card>
          </section>
        </main>
      </div>
    </ThemeProvider>
  );
}
