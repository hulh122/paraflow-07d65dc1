function Profile() {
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

        {/* User Info Section */}
        <div className="bg-white py-4 px-6 rounded-br-3xl rounded-bl-3xl">
          <div className="flex items-center gap-4">
            <div className="overflow-hidden w-16 h-16 rounded-full">
              <img 
                src="https://static-dev.paraflowcontent.com/public/resource/image/ca986930-0cfc-47d5-a855-d97a2409ba4f.jpeg"
                alt="微笑的年轻亚洲女孩"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-[20px] font-medium text-[rgb(61,57,72)]">小迷糊</h1>
                <div className="px-2 py-0.5 rounded-full text-[12px] bg-[rgb(241,242,246)] text-[rgb(122,120,129)]">
                  UID: 890345
                </div>
              </div>
              <p className="mt-1 text-[12px] text-[rgb(122,120,129)]">收藏了 12 个 Labubu</p>
            </div>
            <button className="flex justify-center items-center w-8 h-8">
              <i className="fas fa-gear text-xl text-[rgb(122,120,129)]"></i>
            </button>
          </div>
          <button className="flex justify-center items-center gap-2 w-full mt-4 py-3 rounded-2xl text-[14px] font-medium bg-[rgb(241,242,246)] text-[rgb(61,57,72)]">
            <i className="fas fa-pen-to-square text-[rgb(122,120,129)]"></i>
            <span>编辑个人资料</span>
          </button>
        </div>

        {/* My Labubu Collection */}
        <div className="mt-6 px-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[16px] font-medium text-[rgb(61,57,72)]">我的 Labubu 收藏</h2>
            <a href="#" className="flex items-center text-[12px] text-[rgb(122,120,129)]">
              <span>全部</span>
              <i className="fas fa-chevron-right text-xs ml-1"></i>
            </a>
          </div>
          <div className="overflow-x-auto flex gap-4 pb-2">
            {/* Collection Item 1 */}
            <div className="bg-white overflow-hidden min-w-[140px] rounded-3xl">
              <div className="overflow-hidden w-[140px] h-[140px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/742d0a9d-1d4d-4f3f-abbb-4693f5b7a2b6.jpeg"
                  alt="粉色限量版Labubu玩偶"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium text-[rgb(61,57,72)]">粉色限量Labubu</h3>
                <div className="flex justify-between items-center">
                  <div className="text-[10px] text-[rgb(122,120,129)]">2023/03/12 获得</div>
                  <button className="flex justify-center items-center w-6 h-6">
                    <i className="fas fa-share-nodes text-[rgb(163,136,238)]"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* Collection Item 2 */}
            <div className="bg-white overflow-hidden min-w-[140px] rounded-3xl">
              <div className="overflow-hidden w-[140px] h-[140px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/93b0cfc2-0b40-43c4-9128-565360d2936e.jpeg"
                  alt="蓝色水晶款Labubu玩偶"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium text-[rgb(61,57,72)]">蓝水晶Labubu</h3>
                <div className="flex justify-between items-center">
                  <div className="text-[10px] text-[rgb(122,120,129)]">2023/05/20 获得</div>
                  <button className="flex justify-center items-center w-6 h-6">
                    <i className="fas fa-share-nodes text-[rgb(163,136,238)]"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* Collection Item 3 */}
            <div className="bg-white overflow-hidden min-w-[140px] rounded-3xl">
              <div className="overflow-hidden w-[140px] h-[140px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/cc7b983e-9def-4cdd-a152-0cd135935f28.jpeg"
                  alt="万圣节限定版Labubu"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium text-[rgb(61,57,72)]">南瓜Labubu</h3>
                <div className="flex justify-between items-center">
                  <div className="text-[10px] text-[rgb(122,120,129)]">2023/10/31 获得</div>
                  <button className="flex justify-center items-center w-6 h-6">
                    <i className="fas fa-share-nodes text-[rgb(163,136,238)]"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Function Menu */}
        <div className="mt-6 px-6">
          <div className="bg-white overflow-hidden rounded-3xl">
            <a href="#" className="flex justify-between items-center py-4 px-4 border-b border-[rgb(241,242,246)]">
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl bg-[rgb(247,245,252)]">
                  <i className="fas fa-box text-lg text-[rgb(163,136,238)]"></i>
                </div>
                <span className="text-[14px] text-[rgb(61,57,72)]">订单管理</span>
              </div>
              <i className="fas fa-chevron-right text-[rgb(182,181,186)]"></i>
            </a>
            <a href="#" className="flex justify-between items-center py-4 px-4 border-b border-[rgb(241,242,246)]">
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl bg-[rgb(247,245,252)]">
                  <i className="fas fa-map-marker-alt text-lg text-[rgb(255,143,171)]"></i>
                </div>
                <span className="text-[14px] text-[rgb(61,57,72)]">收货地址</span>
              </div>
              <i className="fas fa-chevron-right text-[rgb(182,181,186)]"></i>
            </a>
            <a href="#" className="flex justify-between items-center py-4 px-4 border-b border-[rgb(241,242,246)]">
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl bg-[rgb(247,245,252)]">
                  <i className="fas fa-ticket text-lg text-[rgb(255,217,102)]"></i>
                </div>
                <span className="text-[14px] text-[rgb(61,57,72)]">我的优惠券</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2 text-[12px] text-[rgb(163,136,238)]">2张未使用</span>
                <i className="fas fa-chevron-right text-[rgb(182,181,186)]"></i>
              </div>
            </a>
            <a href="#" className="flex justify-between items-center py-4 px-4">
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl bg-[rgb(247,245,252)]">
                  <i className="fas fa-headset text-lg text-[rgb(123,204,248)]"></i>
                </div>
                <span className="text-[14px] text-[rgb(61,57,72)]">客服与帮助</span>
              </div>
              <i className="fas fa-chevron-right text-[rgb(182,181,186)]"></i>
            </a>
          </div>
        </div>

        {/* Community Section */}
        <div className="mt-6 px-6">
          <div className="bg-[rgb(163,136,238)] overflow-hidden relative py-4 px-4 rounded-3xl">
            <div className="relative z-10">
              <h3 className="mb-1 text-[16px] font-medium text-white">加入Labubu社区</h3>
              <p className="mb-3 text-[12px] text-white opacity-80">分享你的收藏，认识更多爱好者</p>
              <button className="py-2 px-4 rounded-2xl text-[12px] font-medium bg-white text-[rgb(163,136,238)]">立即加入</button>
            </div>
            <div className="absolute right-0 bottom-0">
              <img 
                src="https://static-dev.paraflowcontent.com/public/resource/image/174c7472-5252-4a66-8264-d5268fe26258.jpeg"
                alt="一群可爱的Labubu玩偶聚在一起"
                className="opacity-60"
              />
            </div>
          </div>
        </div>

        {/* Settings Section */}
        <div className="mt-6 mb-6 px-6">
          <div className="bg-white overflow-hidden rounded-3xl">
            <a href="#" className="flex justify-between items-center py-4 px-4 border-b border-[rgb(241,242,246)]">
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl bg-[rgb(247,245,252)]">
                  <i className="fas fa-sliders-h text-lg text-[rgb(122,120,129)]"></i>
                </div>
                <span className="text-[14px] text-[rgb(61,57,72)]">设置</span>
              </div>
              <i className="fas fa-chevron-right text-[rgb(182,181,186)]"></i>
            </a>
            <a href="#" className="flex justify-between items-center py-4 px-4 border-b border-[rgb(241,242,246)]">
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl bg-[rgb(247,245,252)]">
                  <i className="fas fa-shield-blank text-lg text-[rgb(122,120,129)]"></i>
                </div>
                <span className="text-[14px] text-[rgb(61,57,72)]">隐私政策</span>
              </div>
              <i className="fas fa-chevron-right text-[rgb(182,181,186)]"></i>
            </a>
            <a href="#" className="flex justify-center items-center py-4 px-4">
              <span className="text-[14px] text-[rgb(231,76,60)]">退出登录</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;