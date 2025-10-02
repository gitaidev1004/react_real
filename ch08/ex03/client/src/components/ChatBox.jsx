import React, {useState} from 'react'
import bankApi from '../api/bankApi'

export default function ChatBox({user}){
  const [messages, setMessages] = useState([{role:'system', content:'You are GTBank veteran advisor.'}])
  const [text, setText] = useState('')
  const [reply, setReply] = useState('')

  const send = async ()=>{
    if(!text) return
    const newMsg = [...messages, {role:'user', content: text}]
    setMessages(newMsg)
    setText('')
    const r = await bankApi.chat(newMsg)
    setReply(r.reply)
    setMessages(ms=>[...ms, {role:'assistant', content: r.reply}])
  }

  return (
    <div className='chat card'>
      <h4>베테랑 은행 상담 챗봇</h4>
      <div className='chat-window'>
        {messages.filter(m=>m.role!=='system').map((m,i)=>(
          <div key={i} className={'chat-bubble '+(m.role==='user'?'user':'bot')}>{m.content}</div>
        ))}
      </div>
      <textarea value={text} onChange={e=>setText(e.target.value)} rows={3} placeholder='질문을 입력하세요' />
      <button className='btn' onClick={send}>전송</button>
      {reply && <div className='assistant'>응답: {reply}</div>}
    </div>
  )
}
