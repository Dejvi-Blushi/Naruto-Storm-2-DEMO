import { useGLTF } from "@react-three/drei";

export function useCharacterAnimations(url) {
  const { animations } = useGLTF(url);
  return animations;
}