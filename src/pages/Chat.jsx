import React, { useContext } from 'react'
import { datacontext } from './Context/Usercontext'

export default function Chat() {
  let { showresult, prevUser } = useContext(datacontext)
  
  
  const formatText = (text) => {
    if (!text) return '';
    
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code>$1</code>')
      .replace(/```([\s\S]*?)```/g, '<pre>$1</pre>')
      .replace(/# (.*?)(\n|$)/g, '<h1>$1</h1>')
      .replace(/## (.*?)(\n|$)/g, '<h2>$1</h2>')
      .replace(/### (.*?)(\n|$)/g, '<h3>$1</h3>')
      .replace(/\n/g, '<br />')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  }

  return (
    <>
      <div className="chat-page">
        {prevUser.prompt && (
          <div className="user">
            {prevUser.imgUrl && <img src={prevUser.imgUrl} alt="User uploaded" />}
            <span>{prevUser.prompt}</span>
          </div>
        )}
        {showresult && (
          <div className="ai">
            <p
              className='ai-response'
              dangerouslySetInnerHTML={{ 
                __html: formatText(showresult) 
              }}
            />
          </div>
        )}
      </div>
    </>
  )
}