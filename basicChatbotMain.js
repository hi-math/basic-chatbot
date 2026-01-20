// ChatGPT API 키는 .env 파일에서 VITE_OPENAI_API_KEY로 로드됩니다
const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const API_URL = 'https://api.openai.com/v1/chat/completions';

const messageList = document.getElementById('messageList');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const modelSelect = document.getElementById('modelSelect');
const temperatureSelect = document.getElementById('temperatureSelect');

// 대화 기록 저장
let conversationHistory = [
  { role: 'assistant', content: '안녕하세요! 저는 환경운동전문가입니다. 탄소 중립 실천과 환경 보호에 대해 무엇이든 물어보세요!' }
];

// API 키 확인
if (!API_KEY) {
  console.error('VITE_OPENAI_API_KEY가 .env 파일에 설정되지 않았습니다.');
  showError('API 키가 설정되지 않았습니다. .env 파일을 확인해주세요.');
}

// 메시지 추가 함수
function addMessage(role, content) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${role}-message`;
  
  const titleDiv = document.createElement('div');
  titleDiv.className = 'message-title';
  titleDiv.textContent = role === 'user' ? 'You' : 'Chatbot';
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = content;
  
  messageDiv.appendChild(titleDiv);
  messageDiv.appendChild(contentDiv);
  messageList.appendChild(messageDiv);
  
  // 스크롤을 맨 아래로
  messageList.scrollTop = messageList.scrollHeight;
  
  // 대화 기록에 추가
  conversationHistory.push({ role, content });
}

// 에러 메시지 표시
function showError(message) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = `에러: ${message}`;
  messageList.appendChild(errorDiv);
  messageList.scrollTop = messageList.scrollHeight;
}

// ChatGPT API 호출
async function sendMessage(userMessage) {
  if (!API_KEY) {
    showError('API 키가 설정되지 않았습니다.');
    return;
  }

  // 사용자 메시지 추가
  addMessage('user', userMessage);

  // 로딩 표시
  sendButton.disabled = true;
  messageInput.disabled = true;
  const loadingText = sendButton.textContent;
  sendButton.innerHTML = '<span class="loading"></span>';

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: modelSelect.value,
        messages: [
          { role: 'system', content: '당신은 환경운동전문가로서 탄소 중립 실천에 대한 이야기를 한다. 모든 대화는 환경 보호에 최선을 다하는 관점에서 진행한다.' },
          ...conversationHistory.map(msg => ({
            role: msg.role === 'assistant' ? 'assistant' : 'user',
            content: msg.content
          }))
        ],
        temperature: parseFloat(temperatureSelect.value)
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const assistantMessage = data.choices[0]?.message?.content || '응답을 받을 수 없습니다.';

    // 봇 응답 추가
    addMessage('assistant', assistantMessage);

  } catch (error) {
    console.error('API 호출 에러:', error);
    showError(error.message || '메시지를 보낼 수 없습니다.');
  } finally {
    // 로딩 해제
    sendButton.disabled = false;
    messageInput.disabled = false;
    sendButton.textContent = loadingText;
    messageInput.focus();
  }
}

// 전송 버튼 클릭 이벤트
sendButton.addEventListener('click', () => {
  const message = messageInput.value.trim();
  if (message && !sendButton.disabled) {
    messageInput.value = '';
    sendMessage(message);
  }
});

// Enter 키 이벤트
messageInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    const message = messageInput.value.trim();
    if (message && !sendButton.disabled) {
      messageInput.value = '';
      sendMessage(message);
    }
  }
});

// 초기 포커스
messageInput.focus();
