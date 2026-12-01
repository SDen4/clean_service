import type { ComponentProps, MouseEvent } from 'react';
import { Link as LinkReactRouterDom } from 'react-router-dom';

import { SCROLL_PRODUCT_LIST } from '@/shared/model';

interface IProps extends ComponentProps<typeof LinkReactRouterDom> {
  dataProductScrollId?: string;
}

/** Link с добавленным обработчиком onClick для скролла страницы вверх */
export const Link = ({ dataProductScrollId, ...rest }: IProps) => {
  const onLinkClick = (e: MouseEvent<HTMLAnchorElement>) => {
    rest?.onClick?.(e);
    if (dataProductScrollId) {
      localStorage.setItem(SCROLL_PRODUCT_LIST, dataProductScrollId);
    }
  };

  return <LinkReactRouterDom {...rest} onClick={onLinkClick} />;
};
