import { Feather, Ionicons } from '@expo/vector-icons';

type IconProps = {
  color: string;
  size?: number;
  filled?: boolean;
};

export function HeartIcon({ color, size = 17, filled = false }: IconProps) {
  if (filled) {
    return <Ionicons name="heart" size={size + 1} color={color} />;
  }
  return <Feather name="heart" size={size} color={color} />;
}

export function ShareIcon({ color, size = 16 }: IconProps) {
  return <Feather name="send" size={size} color={color} />;
}

export function CommentBubbleIcon({ color, size = 17 }: IconProps) {
  return <Feather name="message-circle" size={size} color={color} />;
}

export function BellIcon({ color, size = 18 }: IconProps) {
  return <Feather name="bell" size={size} color={color} />;
}

export function HomeTabIcon({ color, size = 19 }: IconProps) {
  return <Feather name="home" size={size} color={color} />;
}

export function ReelsTabIcon({ color, size = 19 }: IconProps) {
  return <Feather name="play-circle" size={size} color={color} />;
}

export function PlusTabIcon({ color, size = 20 }: IconProps) {
  return <Feather name="plus" size={size} color={color} />;
}

export function ProfileTabIcon({ color, size = 19 }: IconProps) {
  return <Feather name="user" size={size} color={color} />;
}
