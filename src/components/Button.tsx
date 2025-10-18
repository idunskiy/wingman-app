import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  TouchableOpacityProps,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
}

const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  style,
  disabled,
  ...props
}) => {
  const buttonStyle: ViewStyle[] = [styles.button, styles[variant]];
  const textStyle: TextStyle[] = [styles.text, styles[`${variant}Text`]];

  if (size === 'small') {
    buttonStyle.push(styles.small);
    textStyle.push(styles.smallText);
  } else if (size === 'large') {
    buttonStyle.push(styles.large);
    textStyle.push(styles.largeText);
  }

  if (disabled) {
    buttonStyle.push(styles.disabled);
  }

  if (style) {
    buttonStyle.push(style as ViewStyle);
  }

  return (
    <TouchableOpacity
      style={buttonStyle}
      disabled={disabled}
      {...props}>
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: '#007AFF',
  },
  secondary: {
    backgroundColor: '#34C759',
  },
  outline: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  disabled: {
    opacity: 0.5,
  },
  small: {
    padding: 8,
    paddingHorizontal: 16,
  },
  large: {
    padding: 20,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  primaryText: {
    color: '#fff',
  },
  secondaryText: {
    color: '#fff',
  },
  outlineText: {
    color: '#1a1a1a',
  },
  smallText: {
    fontSize: 14,
  },
  largeText: {
    fontSize: 18,
  },
});

export default Button;
