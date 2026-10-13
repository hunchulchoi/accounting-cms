import type { StrapiApp } from '@strapi/strapi/admin';
import { Feather, User, Clock, Bell } from '@strapi/icons';
import operations from './operations.json';
import { theme } from './theme';
import logo from './brand.svg';

const icons = { Feather, User, Clock, Bell };
const translations = {
  'app.components.LeftMenu.navbrand.title': 'Horizon CMS',
  'app.components.LeftMenu.navbrand.workplace': '콘텐츠 운영',
  'app.components.LeftMenuLinkContainer.home': '운영 홈',
  'app.components.LeftMenuLinkContainer.settings': '설정',
  'global.content-manager': '콘텐츠 관리',
  'content-manager.plugin.name': '콘텐츠 관리',
  'upload.plugin.name': '미디어',
  'Auth.form.welcome.title': 'Horizon CMS',
  'Auth.form.welcome.subtitle': '법인 콘텐츠 관리에 로그인하세요.',
};

export default {
  config: {
    locales: ['ko'], auth: { logo }, menu: { logo },
    theme: { light: theme },
    tutorials: false, notifications: { releases: false },
    translations: { en: translations, ko: translations },
  },
  register(app: StrapiApp) {
    operations.forEach((operation, index) => {
      app.addMenuLink({
        to: `/content-manager/collection-types/${operation.uid}`,
        icon: icons[operation.icon as keyof typeof icons],
        intlLabel: { id: `operator.menu.${operation.id}`, defaultMessage: operation.label },
        permissions: [{ action: 'plugin::content-manager.explorer.read', subject: operation.uid }],
        position: index + 1,
      });
    });
    // Strapi 5.57 router reducer: keep authentication and plugin routes intact.
    app.router.addRoute(routes => routes.map(route => route.index ? {
      index: true,
      lazy: () => import('./OperatorHome').then(module => ({ Component: module.default })),
    } : route));
  },
};
