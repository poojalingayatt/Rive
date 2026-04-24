import React, {useCallback, useState} from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import Rive, {Alignment, Fit, RNRiveError, RNRiveErrorType} from 'rive-react-native';

const RIVE_RESOURCE_NAME = 'dog';
const STATE_MACHINE_NAME = 'State Machine 1';
const FALLBACK_ANIMATION_NAME = 'IDLE_strength_50';

const STATE_MACHINE_FALLBACK_ERRORS: ReadonlySet<RNRiveErrorType> = new Set([
  RNRiveErrorType.IncorrectStateMachineName,
  RNRiveErrorType.IncorrectStateMachineInput,
]);

const App: React.FC = () => {
  const [useStateMachine, setUseStateMachine] = useState(true);

  const handlePlay = useCallback((animationName: string, isStateMachine: boolean) => {
    console.log('[Rive] onPlay', {animationName, isStateMachine});
  }, []);

  const handleStateChanged = useCallback((stateMachineName: string, stateName: string) => {
    console.log('[Rive] onStateChanged', {stateMachineName, stateName});
  }, []);

  const handleError = useCallback(
    (error: RNRiveError) => {
      console.error('[Rive] onError', {type: error.type, message: error.message});

      if (useStateMachine && STATE_MACHINE_FALLBACK_ERRORS.has(error.type)) {
        console.warn(
          '[Rive] State machine failed. Falling back to autoplay animation:',
          FALLBACK_ANIMATION_NAME
        );
        setUseStateMachine(false);
      }
    },
    [useStateMachine]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Rive
        resourceName={RIVE_RESOURCE_NAME}
        autoplay
        fit={Fit.Cover}
        alignment={Alignment.Center}
        stateMachineName={useStateMachine ? STATE_MACHINE_NAME : undefined}
        animationName={useStateMachine ? undefined : FALLBACK_ANIMATION_NAME}
        onPlay={handlePlay}
        onStateChanged={handleStateChanged}
        onError={handleError}
        style={styles.fullScreenRive}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  fullScreenRive: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});

export default App;
