import { Link, useNavigate, useLocation } from 'react-router';
import { Button } from './ui/button';
import { 
  ArrowLeft, 
  Home, 
  LogOut, 
  Menu, 
  X, 
  User,
  ChevronDown
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  backPath?: string;
  actions?: React.ReactNode;
}

export function DashboardHeader({
  title,
  subtitle,
  showBackButton = true,
  backPath,
  actions,
}: DashboardHeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleBack = () => {
    if (backPath) {
      navigate(backPath);
    } else {
      navigate(-1);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleGoHome = () => {
    navigate('/');
  };

  const getDashboardPath = () => {
    if (user?.role === 'admin') return '/admin';
    if (user?.role === 'teacher') return '/teacher';
    if (user?.role === 'student') return '/student';
    if (user?.role === 'parent') return '/parent/dashboard';
    return '/';
  };

  const getUserInitials = () => {
    if (!user?.name) return 'U';
    return user.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Left Section - Navigation */}
          <div className="flex items-center space-x-2">
            {/* Back Button */}
            {showBackButton && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleBack}
                title="Go Back"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
            )}

            {/* Home Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleGoHome}
              title="Go to Home"
            >
              <Home className="h-5 w-5" />
            </Button>

            {/* Title */}
            <div className="hidden md:flex flex-col ml-4">
              <h1 className="text-xl font-semibold">{title}</h1>
              {subtitle && (
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              )}
            </div>
          </div>

          {/* Mobile Title - Center */}
          <div className="flex md:hidden flex-1 justify-center">
            <h1 className="text-lg font-semibold truncate max-w-[200px]">{title}</h1>
          </div>

          {/* Right Section - Actions & User Menu */}
          <div className="flex items-center space-x-2">
            {/* Custom Actions */}
            {actions && <div className="hidden sm:flex items-center space-x-2">{actions}</div>}

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {getUserInitials()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden lg:inline-block text-sm font-medium">
                    {user?.name || 'User'}
                  </span>
                  <ChevronDown className="h-4 w-4 hidden lg:block" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{user?.name || 'User'}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                    {user?.role && (
                      <p className="text-xs text-muted-foreground capitalize">
                        Role: {user.role}
                      </p>
                    )}
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                <DropdownMenuItem onClick={() => navigate(getDashboardPath())}>
                  <Home className="mr-2 h-4 w-4" />
                  <span>Dashboard Home</span>
                </DropdownMenuItem>

                <DropdownMenuItem onClick={handleGoHome}>
                  <Home className="mr-2 h-4 w-4" />
                  <span>Main Website</span>
                </DropdownMenuItem>

                {showBackButton && (
                  <DropdownMenuItem onClick={handleBack}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    <span>Go Back</span>
                  </DropdownMenuItem>
                )}

                <DropdownMenuSeparator />
                
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="sm:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t py-4 space-y-2">
            {actions && (
              <div className="pb-2 border-b space-y-2">
                {actions}
              </div>
            )}
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => {
                navigate(getDashboardPath());
                setMobileMenuOpen(false);
              }}
            >
              <Home className="mr-2 h-4 w-4" />
              Dashboard Home
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => {
                handleGoHome();
                setMobileMenuOpen(false);
              }}
            >
              <Home className="mr-2 h-4 w-4" />
              Main Website
            </Button>
            {showBackButton && (
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => {
                  handleBack();
                  setMobileMenuOpen(false);
                }}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Button>
            )}
            <Button
              variant="ghost"
              className="w-full justify-start text-red-600"
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
