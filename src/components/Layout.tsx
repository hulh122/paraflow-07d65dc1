import BottomNavigation from './BottomNavigation';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="min-h-screen flex flex-col">
        <main className="flex-1">
          {children}
        </main>
        <BottomNavigation />
      </div>
    </div>
  );
};

export default Layout;