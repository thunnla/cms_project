import Button from './Button';
import useThemeStore from '../../hooks/useTheme';

function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const isDark = theme === 'dark';

  return (
    <Button
      type="button"
      onClick={toggleTheme}
      title={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
      variant="ghost"
      className="h-11 px-4"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm shadow-sm dark:bg-slate-900">
        {isDark ? '☾' : '☀'}
      </span>
      <span>{isDark ? 'Dark' : 'Light'}</span>
    </Button>
  );
}

export default ThemeToggle;