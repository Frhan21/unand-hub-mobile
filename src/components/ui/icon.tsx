import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import type { ComponentProps } from 'react';

type IconProps = Omit<ComponentProps<typeof MaterialDesignIcons>, 'name'> & {
  name: ComponentProps<typeof MaterialDesignIcons>['name'];
};

export function Icon({ color = '#3e4a3e', size = 22, ...props }: IconProps) {
  return <MaterialDesignIcons color={color} size={size} {...props} />;
}
