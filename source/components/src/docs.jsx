import { React, cx } from './util.js';

export function Prose({ as: Tag = 'article', className, children, ...rest }) {
  return <Tag className={cx('ts-prose', className)} {...rest}>{children}</Tag>;
}
