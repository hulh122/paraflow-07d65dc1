import { useState } from 'react';
import { Link } from 'react-router-dom';

function BoxOpening() {
  const [isOpened, setIsOpened] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleOpenBox = () => {
    setIsLoading(true);
    // Simulate box opening animation delay
    setTimeout(() => {
      setIsLoading(false);
      setIsOpened(true);
    }, 2000);
  };
  return (
    <div className="labubu-app flex relative flex-col justify-between w-[390px] min-h-[844px] mx-auto">
      {/* Status Bar */}
      <div>
        <div className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium text-[rgb(61,57,72)]">
          <div className="time">9:41</div>
          <div className="text-xs flex gap-1.5">
            <i className="fas fa-signal-perfect"></i>
            <i className="fas fa-wifi-strong"></i>
            <i className="fas fa-battery-three-quarters"></i>
          </div>
        </div>

        {/* Header */}
        <header className="flex justify-between items-center h-14 pr-6 pl-6 py-1.5">
          <div className="flex items-center">
            <Link to="/box-selection" className="flex justify-center items-center w-8 h-8 mr-2">
              <i className="fas fa-chevron-left text-lg text-[rgb(61,57,72)]"></i>
            </Link>
            <div>
              <h1 className="text-[16px] font-medium text-[rgb(61,57,72)]">星际探险限定系列</h1>
              <p className="text-[12px] text-[rgb(122,120,129)]">Labubu太空探险家</p>
            </div>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-history text-[rgb(122,120,129)]"></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col pr-6 pl-6">
          {/* Probability Section */}
          <div className="bg-white mb-5 p-4 rounded-3xl">
            <h2 className="mb-3 text-[16px] font-medium text-[rgb(61,57,72)]">抽盒概率</h2>
            
            {/* Probability Item 1 */}
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[14px] font-medium text-[rgb(61,57,72)]">太空船长 (稀有)</span>
                <span className="text-[12px] font-medium text-[rgb(255,143,171)]">5%</span>
              </div>
              <div className="w-full bg-[rgb(241,242,246)] rounded-full h-2">
                <div className="bg-[rgb(255,143,171)] h-2 rounded-full" style={{width: '5%'}}></div>
              </div>
            </div>

            {/* Probability Item 2 */}
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[14px] font-medium text-[rgb(61,57,72)]">星际探险家 (限定)</span>
                <span className="text-[12px] font-medium text-[rgb(123,204,248)]">15%</span>
              </div>
              <div className="w-full bg-[rgb(241,242,246)] rounded-full h-2">
                <div className="bg-[rgb(123,204,248)] h-2 rounded-full" style={{width: '15%'}}></div>
              </div>
            </div>

            {/* Probability Item 3 */}
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[14px] font-medium text-[rgb(61,57,72)]">星球守护者 (普通)</span>
                <span className="text-[12px] font-medium text-[rgb(130,224,170)]">30%</span>
              </div>
              <div className="w-full bg-[rgb(241,242,246)] rounded-full h-2">
                <div className="bg-[rgb(130,224,170)] h-2 rounded-full" style={{width: '30%'}}></div>
              </div>
            </div>

            {/* Probability Item 4 */}
            <div className="mb-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[14px] font-medium text-[rgb(61,57,72)]">银河旅行者 (普通)</span>
                <span className="text-[12px] font-medium text-[rgb(255,217,102)]">50%</span>
              </div>
              <div className="w-full bg-[rgb(241,242,246)] rounded-full h-2">
                <div className="bg-[rgb(255,217,102)] h-2 rounded-full" style={{width: '50%'}}></div>
              </div>
            </div>
          </div>

          {/* Box Opening Animation Area */}
          {!isOpened && (
            <div className="bg-white flex flex-col items-center mb-5 p-4 rounded-3xl">
              <div className="flex justify-center items-center w-[240px] h-[240px] mb-4">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/5f07d079-b3e0-45ba-835a-97e26bad6639.jpeg"
                  alt="彩色神秘盒子，星际主题的Labubu潮玩盒子"
                  className={`w-[240px] h-[240px] object-cover ${isLoading ? 'animate-pulse' : ''}`}
                />
              </div>
              <div className="text-center">
                <h3 className="mb-2 text-[16px] font-medium text-[rgb(61,57,72)]">
                  {isLoading ? '正在开启神秘盒子...' : '准备好开启你的太空探险了吗？'}
                </h3>
                <p className="text-[12px] text-[rgb(122,120,129)]">
                  {isLoading ? '请稍等，惊喜即将揭晓！' : '点击下方按钮，揭晓你的专属Labubu'}
                </p>
              </div>
            </div>
          )}

          {/* Result Section */}
          {isOpened && (
            <div className="bg-white flex flex-col items-center mb-5 p-4 rounded-3xl">
            <div className="flex justify-center items-center w-[240px] h-[240px] mb-4">
              <img 
                src="https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg"
                alt="限定版太空Labubu玩偶"
                className="w-[240px] h-[240px] object-cover"
              />
            </div>
            <div className="text-center mb-4">
              <div className="flex justify-center mb-1">
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-[rgb(123,204,248)] text-white">限定款</span>
              </div>
              <h3 className="mb-1 text-[20px] font-medium text-[rgb(61,57,72)]">恭喜！欧气爆发！</h3>
              <h4 className="mb-2 text-[16px] font-medium text-[rgb(163,136,238)]">你获得了「星际探险家」</h4>
              <p className="text-[12px] text-[rgb(122,120,129)]">全球限量发售，仅1000个</p>
            </div>
            <div className="flex gap-3">
              <button className="py-2 px-4 border border-[rgb(163,136,238)] rounded-2xl text-[14px] font-medium text-[rgb(163,136,238)] bg-white">加入收藏</button>
              <button className="py-2 px-4 rounded-2xl text-[14px] font-medium bg-[rgb(163,136,238)] text-white">立即寄出</button>
            </div>
            </div>
          )}
        </main>
      </div>

      {/* Bottom Button */}
      {!isOpened && (
        <div className="mt-auto px-6 pb-6">
          <button 
            onClick={handleOpenBox}
            disabled={isLoading}
            className={`flex relative justify-center items-center w-full py-4 rounded-2xl text-[16px] font-medium overflow-hidden ${
              isLoading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-[rgb(163,136,238)] hover:bg-[rgb(143,116,218)]'
            } text-white`}
          >
            <span className="z-10">
              {isLoading ? '抽取中...' : '立即抽取 ¥69'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

export default BoxOpening;