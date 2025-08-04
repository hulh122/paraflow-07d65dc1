import { Link } from 'react-router-dom';

function BoxSelection() {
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
              <i className="fas fa-gift text-2xl text-[rgb(163,136,238)]"></i>
            </div>
            <h1 className="text-[20px] font-medium text-[rgb(61,57,72)]">盲盒抽盒</h1>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-history text-[rgb(122,120,129)]"></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col pr-6 pl-6">
          {/* New Series Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[16px] font-medium text-[rgb(61,57,72)]">新品系列</h2>
              <a href="#" className="flex items-center text-[12px] text-[rgb(122,120,129)]">
                <span>查看全部</span>
                <i className="fas fa-chevron-right text-xs ml-1"></i>
              </a>
            </div>
            <div className="overflow-x-auto flex gap-4 pb-2">
              {/* Series Card 1 */}
              <div className="bg-white overflow-hidden min-w-[140px] rounded-3xl">
                <div className="overflow-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/0bbcaba2-69ec-4c32-a568-7947044fbe3f.jpeg"
                    alt="粉色星空限量版Labubu玩偶"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium text-[rgb(61,57,72)]">星空梦境系列</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium text-[rgb(163,136,238)]">¥69</span>
                    <div className="px-2 py-0.5 rounded-full text-[10px] bg-[rgb(163,136,238)] text-white">稀有款5%</div>
                  </div>
                </div>
              </div>

              {/* Series Card 2 */}
              <div className="bg-white overflow-hidden min-w-[140px] rounded-3xl">
                <div className="overflow-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/7bef08e3-8f94-4ca3-9a06-1f68ee8dd953.jpeg"
                    alt="海洋世界Labubu系列"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium text-[rgb(61,57,72)]">海洋世界系列</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium text-[rgb(163,136,238)]">¥79</span>
                    <div className="px-2 py-0.5 rounded-full text-[10px] bg-[rgb(123,204,248)] text-white">限量款</div>
                  </div>
                </div>
              </div>

              {/* Series Card 3 */}
              <div className="bg-white overflow-hidden min-w-[140px] rounded-3xl">
                <div className="overflow-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/ecd23712-dd92-4b8f-a42b-1f7559f386c1.jpeg"
                    alt="糖果仙境Labubu系列"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium text-[rgb(61,57,72)]">糖果仙境系列</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium text-[rgb(163,136,238)]">¥59</span>
                    <div className="px-2 py-0.5 rounded-full text-[10px] bg-[rgb(255,143,171)] text-white">预售中</div>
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
            
            {/* Popular Series Card 1 */}
            <div className="bg-white overflow-hidden mb-4 rounded-3xl">
              <div className="overflow-hidden w-full h-[200px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/5503032d-89d7-4dec-86de-00ca7955f623.jpeg"
                  alt="太空探险系列Labubu"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="mb-1 text-[16px] font-medium text-[rgb(61,57,72)]">太空探险系列</h3>
                <p className="mb-3 text-[12px] text-[rgb(122,120,129)]">限量发售1000个，含金色特殊款</p>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium text-[rgb(163,136,238)]">¥69起</span>
                  <Link to="/box-opening" className="inline-block py-2 px-4 rounded-2xl text-[12px] bg-[rgb(163,136,238)] text-white no-underline">立即抽盒</Link>
                </div>
              </div>
            </div>

            {/* Popular Series Card 2 */}
            <div className="bg-white overflow-hidden mb-4 rounded-3xl">
              <div className="overflow-hidden w-full h-[200px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/768729d3-fb5a-4946-af44-16583fdc0435.jpeg"
                  alt="万圣节限定Labubu系列"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="mb-1 text-[16px] font-medium text-[rgb(61,57,72)]">万圣节限定系列</h3>
                <p className="mb-3 text-[12px] text-[rgb(122,120,129)]">南瓜主题，隐藏荧光款概率10%</p>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium text-[rgb(163,136,238)]">¥59起</span>
                  <Link to="/box-opening" className="inline-block py-2 px-4 rounded-2xl text-[12px] bg-[rgb(163,136,238)] text-white no-underline">立即抽盒</Link>
                </div>
              </div>
            </div>

            {/* Popular Series Card 3 */}
            <div className="bg-white overflow-hidden rounded-3xl">
              <div className="overflow-hidden w-full h-[200px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/cc960a4a-03b8-4a09-94bb-4c77fbe744e9.jpeg"
                  alt="春日花园系列Labubu"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="mb-1 text-[16px] font-medium text-[rgb(61,57,72)]">春日花园系列</h3>
                <p className="mb-3 text-[12px] text-[rgb(122,120,129)]">四种花色可集齐，稀有款概率15%</p>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium text-[rgb(163,136,238)]">¥69起</span>
                  <Link to="/box-opening" className="inline-block py-2 px-4 rounded-2xl text-[12px] bg-[rgb(163,136,238)] text-white no-underline">立即抽盒</Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default BoxSelection;