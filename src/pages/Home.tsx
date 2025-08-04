import { Link } from 'react-router-dom';

function Home() {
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
            <div className="flex justify-center items-center w-8 h-8 mr-2">
              <i className="fas fa-dragon text-2xl text-[rgb(163,136,238)]"></i>
            </div>
            <h1 className="text-[20px] font-medium text-[rgb(61,57,72)]">Labubu潮玩</h1>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-search text-[rgb(122,120,129)]"></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col pr-6 pl-6">
          {/* Carousel Banner */}
          <div className="overflow-hidden relative w-full h-[180px] mt-4 mb-6 rounded-3xl">
            <img 
              src="https://static-dev.paraflowcontent.com/public/resource/image/174aa162-5c06-47a7-b060-c68f4576bc82.jpeg" 
              alt="Labubu最新限量版潮玩系列"
              className="w-full h-full object-cover"
            />
            <div className="flex absolute bottom-4 left-0 justify-center w-full">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-[rgb(163,136,238)]"></div>
                <div className="w-2 h-2 rounded-full bg-white opacity-70"></div>
                <div className="w-2 h-2 rounded-full bg-white opacity-70"></div>
              </div>
            </div>
          </div>

          {/* New Products Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[16px] font-medium text-[rgb(61,57,72)]">新品速递</h2>
              <a href="#" className="flex items-center text-[12px] text-[rgb(122,120,129)]">
                <span>查看全部</span>
                <i className="fas fa-chevron-right text-xs ml-1"></i>
              </a>
            </div>
            <div className="overflow-x-auto flex gap-4 pb-2">
              {/* Product Card 1 */}
              <div className="bg-white overflow-hidden min-w-[140px] rounded-3xl">
                <div className="overflow-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/e7c6142a-d9eb-4150-8706-3a0959a2977e.jpeg"
                    alt="粉色限量版Labubu玩偶"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium text-[rgb(61,57,72)]">粉色限量Labubu</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium text-[rgb(163,136,238)]">¥299</span>
                    <div className="px-2 py-0.5 rounded-full text-[10px] bg-[rgb(163,136,238)] text-white">抢购中</div>
                  </div>
                </div>
              </div>

              {/* Product Card 2 */}
              <div className="bg-white overflow-hidden min-w-[140px] rounded-3xl">
                <div className="overflow-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/590c9e65-5640-4f62-a1a0-88c2a54d2a05.jpeg"
                    alt="蓝色限量版Labubu玩偶"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium text-[rgb(61,57,72)]">蓝水晶Labubu</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium text-[rgb(163,136,238)]">¥349</span>
                    <div className="px-2 py-0.5 rounded-full text-[10px] bg-[rgb(255,143,171)] text-white">预约</div>
                  </div>
                </div>
              </div>

              {/* Product Card 3 */}
              <div className="bg-white overflow-hidden min-w-[140px] rounded-3xl">
                <div className="overflow-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/f2ee33ec-e04c-43b6-9f59-d0ae8936c5e6.jpeg"
                    alt="夏日限定绿色Labubu玩偶"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium text-[rgb(61,57,72)]">夏日限定Labubu</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium text-[rgb(163,136,238)]">¥399</span>
                    <div className="px-2 py-0.5 rounded-full text-[10px] bg-[rgb(123,204,248)] text-white">即将售罄</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Popular Series Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[16px] font-medium text-[rgb(61,57,72)]">热门系列</h2>
              <a href="#" className="flex items-center text-[12px] text-[rgb(122,120,129)]">
                <span>查看全部</span>
                <i className="fas fa-chevron-right text-xs ml-1"></i>
              </a>
            </div>
            
            {/* Series Card 1 */}
            <div className="bg-white overflow-hidden mb-4 rounded-3xl">
              <div className="overflow-hidden w-full h-[200px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/4664fd00-424b-4ff8-80a8-90920af38429.jpeg"
                  alt="太空探险系列Labubu"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="mb-1 text-[16px] font-medium text-[rgb(61,57,72)]">太空探险系列</h3>
                <p className="mb-3 text-[12px] text-[rgb(122,120,129)]">限量发售1000个，跨界宇宙探索主题</p>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium text-[rgb(163,136,238)]">¥599起</span>
                  <Link to="/box-selection" className="inline-block py-2 px-4 rounded-2xl text-[12px] bg-[rgb(163,136,238)] text-white no-underline">立即查看</Link>
                </div>
              </div>
            </div>

            {/* Series Card 2 */}
            <div className="bg-white overflow-hidden rounded-3xl">
              <div className="overflow-hidden w-full h-[200px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/7b8de5f9-fdb2-4974-8332-4e30ba7c228d.jpeg"
                  alt="万圣节限定Labubu系列"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="mb-1 text-[16px] font-medium text-[rgb(61,57,72)]">万圣节限定系列</h3>
                <p className="mb-3 text-[12px] text-[rgb(122,120,129)]">专为节日设计，糖果色幽灵主题</p>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium text-[rgb(163,136,238)]">¥499起</span>
                  <Link to="/box-selection" className="inline-block py-2 px-4 rounded-2xl text-[12px] bg-[rgb(163,136,238)] text-white no-underline">立即查看</Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Home;