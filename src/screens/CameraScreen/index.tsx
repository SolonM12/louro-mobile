import { useIsFocused } from '@react-navigation/native';
import { CameraComponent } from '../../components/CameraComponent';
export default function CameraScreen() {
  const isFocused = useIsFocused();

  return <CameraComponent isActive={isFocused} />;
}