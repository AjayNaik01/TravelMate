import { useEffect } from 'react';
import { BackHandler } from 'react-native';

/**
 * Requirement 1: Core BackHandler listener registered/cleaned up correctly in useEffect.
 * 
 * @param onBackButtonPress - Function that returns true to consume the event (block navigation) or false to bubble it (allow navigation)
 */
export default function useBackHandler(onBackButtonPress: () => boolean) {
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackButtonPress);

    // Cleanup: Native listener must be removed on unmount to prevent leaks and incorrect behavior on other screens
    return () => backHandler.remove();
  }, [onBackButtonPress]);
}
