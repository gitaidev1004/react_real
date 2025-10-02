import React, { useReducer, useRef } from 'react';
import TextInput from '../components/ui/TextInput';
import Button from '../components/ui/Button';

const initialState = { values: { email:'', password:'' }, errors: {}, touched: {}, loading: false, serverError: null };

function reducer(state, action) {
  switch(action.type) {
    case 'SET_FIELD': return { ...state, values: { ...state.values, [action.field]: action.value } };
    case 'SET_ERROR': return { ...state, errors: { ...state.errors, [action.field]: action.error } };
    case 'SET_TOUCHED': return { ...state, touched: { ...state.touched, [action.field]: true } };
    case 'SUBMIT_START': return { ...state, loading: true, serverError: null };
    case 'SUBMIT_SUCCESS': return { ...state, loading: false };
    case 'SUBMIT_FAIL': return { ...state, loading: false, serverError: action.error };
    default: return state;
  }
}

function validate({ email, password }) {
  const errors = {};
  if (!email) errors.email = '이메일을 입력하세요';
  else if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = '유효한 이메일이 아닙니다';
  if (!password) errors.password = '비밀번호를 입력하세요';
  else if (password.length < 6) errors.password = '비밀번호는 6자 이상';
  return errors;
}

export default function LoginFormReducer() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const emailRef = useRef();

  const handleChange = (field) => (val) => {
    dispatch({ type: 'SET_FIELD', field, value: val });
    const errors = validate({ ...state.values, [field]: val });
    dispatch({ type: 'SET_ERROR', field, error: errors[field] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate(state.values);
    if (Object.keys(errors).length) {
      Object.keys(errors).forEach(f => dispatch({ type:'SET_ERROR', field: f, error: errors[f] }));
      return;
    }
    dispatch({ type: 'SUBMIT_START' });
    try {
      await new Promise((res) => setTimeout(res, 900)); // fake API
      dispatch({ type: 'SUBMIT_SUCCESS' });
      alert('로그인 성공');
    } catch (err) {
      dispatch({ type: 'SUBMIT_FAIL', error: '서버 오류' });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate style={{display:'grid',gap:12}}>
      <TextInput id="email" ref={emailRef} label="이메일" value={state.values.email} onChange={handleChange('email')} error={state.errors.email} />
      <TextInput id="password" label="비밀번호" value={state.values.password} onChange={handleChange('password')} type="password" error={state.errors.password} />
      {state.serverError && <div role="alert" style={{color:'red'}}>{state.serverError}</div>}
      <Button type="submit" loading={state.loading}>로그인</Button>
    </form>
  );
}
