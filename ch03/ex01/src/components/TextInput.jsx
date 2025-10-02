import React, { useState, useEffect } from 'react';

export default function TextInput({ id, label, value: controlledValue, onChange, placeholder, required=false, pattern }) {
  const [value, setValue] = useState(controlledValue || '');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { if (controlledValue !== undefined) setValue(controlledValue); }, [controlledValue]);

  useEffect(() => {
    if (!touched) return;
    if (required && !value) setError('필수 입력입니다.');
    else if (pattern && !new RegExp(pattern).test(value)) setError('형식이 맞지 않습니다.');
    else setError('');
  }, [value, touched, required, pattern]);

  function handleChange(e){
    setValue(e.target.value);
    onChange?.(e.target.value);
  }

  return (
    <div style={{ marginBottom: 12 }}>
      {label && <label htmlFor={id} style={{ display:'block', marginBottom:6 }}>{label}{required && '*'}</label>}
      <input id={id} value={value} onChange={handleChange} onBlur={()=>setTouched(true)} placeholder={placeholder} style={{ padding:10, borderRadius:8, border:'1px solid #e5e7eb', width:'100%' }} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
      {error && <div id={`${id}-error`} role="alert" style={{ color:'red', marginTop:6 }}>{error}</div>}
    </div>
  );
}
