export const themeKey = 'mamali-appearance';
export const themeQuery = '(prefers-color-scheme: dark)';
export type Mode = 'system' | 'dark' | 'light';

export const initializeTheme = `(function(){var mode='system';try{mode=localStorage.getItem('${themeKey}')||mode}catch(e){}document.documentElement.dataset.theme=(mode==='dark'||(mode!=='light'&&matchMedia('${themeQuery}').matches))?'dark':'light'})()`;
