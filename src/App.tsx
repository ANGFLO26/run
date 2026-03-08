import { useState, useEffect } from 'react';
import { Heart, Sparkles, Gift, Flower2 } from 'lucide-react';
import './App.css';

interface Message {
  icon: React.ReactNode;
  title: string;
  content: string;
}

const messages: Message[] = [
  {
    icon: <Heart className="w-5 h-5 text-rose-500" />,
    title: 'Yêu thương',
    content: 'Gửi đến bạn những lời chúc tốt đẹp nhất, yêu thương nhất trong ngày đặc biệt này!',
  },
  {
    icon: <Sparkles className="w-5 h-5 text-purple-500" />,
    title: 'Tỏa sáng',
    content: 'Chúc bạn luôn tỏa sáng như những vì sao, rạng rỡ và xinh đẹp mỗi ngày!',
  },
  {
    icon: <Gift className="w-5 h-5 text-pink-500" />,
    title: 'Hạnh phúc',
    content: 'Mong rằng cuộc sống của bạn luôn tràn ngập niềm vui và hạnh phúc!',
  },
  {
    icon: <Flower2 className="w-5 h-5 text-pink-400" />,
    title: 'Xinh đẹp',
    content: 'Bạn là đóa hoa đẹp nhất, luôn tươi thắm và rực rỡ trong mắt mọi người!',
  },
];

function App() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
        setIsFading(false);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-bg">
      <div className="card fade-in">
        {/* Rose Image */}
        <div className="card-image-wrapper slide-in-up">
          <img src="/rose.png" alt="Hoa hồng" className="card-image" />
        </div>

        {/* Title */}
        <div className="card-title-section slide-in-up" style={{ animationDelay: '0.15s' }}>
          <p className="card-subtitle">Ngày Quốc tế Phụ nữ</p>
          <h1 className="card-title">Chúc mừng 8/3</h1>
        </div>

        {/* Divider */}
        <div className="card-divider slide-in-up" style={{ animationDelay: '0.3s' }} />

        {/* Rotating Messages */}
        <div className={`card-message slide-in-up ${isFading ? 'message-fade-out' : 'message-fade-in'}`} style={{ animationDelay: '0.4s' }}>
          <div className="message-header">
            {messages[currentMessageIndex].icon}
            <span className="message-title">{messages[currentMessageIndex].title}</span>
          </div>
          <p className="message-content">{messages[currentMessageIndex].content}</p>
        </div>

        {/* Message Dots */}
        <div className="card-dots slide-in-up" style={{ animationDelay: '0.5s' }}>
          {messages.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsFading(true);
                setTimeout(() => {
                  setCurrentMessageIndex(index);
                  setIsFading(false);
                }, 300);
              }}
              className={`dot ${index === currentMessageIndex ? 'dot-active' : ''}`}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="card-footer slide-in-up" style={{ animationDelay: '0.6s' }}>
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
          <span>Chúc bạn một ngày 8/3 thật ý nghĩa!</span>
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
        </div>
      </div>
    </div>
  );
}

export default App;
