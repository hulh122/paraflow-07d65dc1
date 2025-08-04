import { Link, useLocation } from 'react-router-dom';

function BottomNavigation() {
  const location = useLocation();

  const navItems = [
    {
      path: '/',
      icon: 'fas fa-house',
      label: '首页'
    },
    {
      path: '/box-selection',
      icon: 'fas fa-gift',
      label: '抽盒'
    },
    {
      path: '/profile',
      icon: 'fas fa-user',
      label: '我的'
    }
  ];

  return (
    <div className="flex flex-col mt-6">
      <nav className="bg-white flex justify-around items-center py-6 px-6">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path}
              to={item.path} 
              className="flex flex-col flex-1 items-center"
            >
              <div className="flex justify-center items-center w-6 h-6">
                <i className={`${item.icon} ${isActive ? 'text-[rgb(163,136,238)]' : 'text-[rgb(122,120,129)]'}`}></i>
              </div>
              <span className={`mt-1 text-[12px] ${isActive ? 'font-medium text-[rgb(163,136,238)]' : 'text-[rgb(122,120,129)]'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
      <div className="bg-white flex justify-center items-center h-[34px]">
        <div className="w-[134px] h-[5px] rounded-[3px] bg-gray-300"></div>
      </div>
    </div>
  );
}

export default BottomNavigation;