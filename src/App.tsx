import { Heart } from 'lucide-react';
import './App.css';

function App() {
  return (
    <div className="page-bg">
      <div className="card fade-in">
        {/* Rose Image */}
        <div className="card-image-wrapper slide-in-up">
          <img src="/rose.png" alt="Hoa hồng" className="card-image" />
        </div>

        {/* Title */}
        <div className="card-title-section slide-in-up" style={{ animationDelay: '0.15s' }}>
          <h1 className="card-title">Hiền ơi </h1>
        </div>

        {/* Divider */}
        <div className="card-divider slide-in-up" style={{ animationDelay: '0.3s' }} />

        {/* Greeting Message */}
        <div className="card-message slide-in-up" style={{ animationDelay: '0.4s' }}>
          <p className="wish-text">
            Chúc Hiền
          </p>
          <p className="wish-occasion">
            8 tháng 3 vui vẻ
          </p>
          <p className="wish-closing">
            mọi điều tốt đẹp phía trước nhâ 💕
          </p>
        </div>

        {/* Footer */}
        <div className="card-footer slide-in-up" style={{ animationDelay: '0.5s' }}>
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
        </div>
      </div>
    </div>
  );
}

export default App;
