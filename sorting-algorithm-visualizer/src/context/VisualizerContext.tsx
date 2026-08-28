import React, { createContext, useContext, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  AlgorithmId,
  ArrayElement,
  ColorThemeMode,
  DatasetPreset,
  Step,
  StepSnapshot,
} from '../types';
import { ALGORITHMS } from '../algorithms';
import { generateArrayPreset } from '../utils/arrayGenerators';
import { computeSnapshots } from '../utils/snapshotEngine';
import { sound } from '../utils/audio';

interface VisualizerContextType {
  selectedAlgorithm: AlgorithmId;
  arraySize: number;
  datasetPreset: DatasetPreset;
  customInput: string;
  initialArray: ArrayElement[];
  steps: Step[];
  snapshots: StepSnapshot[];
  currentStepIndex: number;
  currentSnapshot: StepSnapshot;
  isPlaying: boolean;
  speed: number;
  soundEnabled: boolean;
  showStabilityTags: boolean;
  reduceMotion: boolean;
  colorTheme: ColorThemeMode;
  isCallStackOpen: boolean;
  isPseudocodeOpen: boolean;
  isLegendOpen: boolean;
  isLearnMoreOpen: boolean;
  isCustomInputModalOpen: boolean;

  // Actions
  selectAlgorithm: (id: AlgorithmId) => void;
  setArraySize: (size: number) => void;
  setDatasetPreset: (preset: DatasetPreset, customData?: string) => void;
  setSpeed: (speed: number) => void;
  togglePlay: () => void;
  play: () => void;
  pause: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  seekToStep: (index: number) => void;
  resetToInitial: () => void;
  randomizeArray: () => void;
  applyCustomInput: (inputStr: string) => void;
  toggleSound: () => void;
  toggleStabilityTags: () => void;
  toggleReduceMotion: () => void;
  setColorTheme: (theme: ColorThemeMode) => void;
  setCallStackOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setPseudocodeOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setLegendOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setLearnMoreOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setCustomInputModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const VisualizerContext = createContext<VisualizerContextType | null>(null);

export function VisualizerProvider({ children }: { children: React.ReactNode }) {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<AlgorithmId>('quick');
  const [arraySize, setArraySizeState] = useState<number>(30);
  const [datasetPreset, setDatasetPresetState] = useState<DatasetPreset>('random');
  const [customInput, setCustomInput] = useState<string>('45, 18, 92, 12, 34, 78, 23, 56, 12, 89, 45, 67, 3');

  // Accessibility & UI Toggles
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [showStabilityTags, setShowStabilityTags] = useState<boolean>(true);
  const [reduceMotion, setReduceMotion] = useState<boolean>(false);
  const [colorTheme, setColorTheme] = useState<ColorThemeMode>('default');

  // Panels visibility
  const [isCallStackOpen, setCallStackOpen] = useState<boolean>(true);
  const [isPseudocodeOpen, setPseudocodeOpen] = useState<boolean>(true);
  const [isLegendOpen, setLegendOpen] = useState<boolean>(true);
  const [isLearnMoreOpen, setLearnMoreOpen] = useState<boolean>(false);
  const [isCustomInputModalOpen, setCustomInputModalOpen] = useState<boolean>(false);

  // Playback
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(60); // ms per step
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  // Array generation
  const [initialArray, setInitialArray] = useState<ArrayElement[]>(() =>
    generateArrayPreset('random', 30)
  );

  // Compute steps and snapshots whenever algorithm or initialArray changes
  const { steps, snapshots } = useMemo(() => {
    const algoDef = ALGORITHMS[selectedAlgorithm];
    const generatedSteps = algoDef ? algoDef.generateSteps(initialArray) : [];
    const generatedSnapshots = computeSnapshots(initialArray, generatedSteps);
    return {
      steps: generatedSteps,
      snapshots: generatedSnapshots,
    };
  }, [selectedAlgorithm, initialArray]);

  // Ensure current step is bounded
  const boundedStepIndex = Math.min(currentStepIndex, snapshots.length - 1);
  const currentSnapshot = snapshots[boundedStepIndex] || snapshots[0];

  // Sound sync
  useEffect(() => {
    sound.setMuted(!soundEnabled);
  }, [soundEnabled]);

  // Audio trigger on step change
  const lastSoundStep = useRef<number>(-1);
  useEffect(() => {
    if (soundEnabled && boundedStepIndex !== lastSoundStep.current && currentSnapshot) {
      lastSoundStep.current = boundedStepIndex;
      const comp = currentSnapshot.comparingIndices;
      const swp = currentSnapshot.swappingIndices;
      const ovw = currentSnapshot.overwritingIndex;

      let valToPlay: number | null = null;
      if (swp) {
        valToPlay = currentSnapshot.array[swp[0]]?.value ?? null;
      } else if (comp) {
        valToPlay = currentSnapshot.array[comp[0]]?.value ?? null;
      } else if (ovw !== null) {
        valToPlay = currentSnapshot.array[ovw]?.value ?? null;
      }

      if (valToPlay !== null) {
        sound.playTone(valToPlay, 5, 100, Math.min(40, speed));
      }
    }
  }, [boundedStepIndex, currentSnapshot, soundEnabled, speed]);

  // Playback Loop via requestAnimationFrame
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const currentStepRef = useRef(currentStepIndex);
  currentStepRef.current = currentStepIndex;

  const totalStepsRef = useRef(steps.length);
  totalStepsRef.current = steps.length;

  const speedRef = useRef(speed);
  speedRef.current = speed;

  const lastStepTimeRef = useRef<number>(0);

  useEffect(() => {
    let animationFrameId: number;

    const tick = (timestamp: number) => {
      if (!isPlayingRef.current) return;

      const elapsed = timestamp - lastStepTimeRef.current;
      const targetDelay = speedRef.current;

      if (elapsed >= targetDelay) {
        // For ultra-fast speeds (speed <= 10ms), advance multiple steps per frame to prevent FPS bottleneck
        const stepsToAdvance = targetDelay <= 5 ? Math.max(1, Math.floor(elapsed / targetDelay)) : 1;
        const nextStep = Math.min(currentStepRef.current + stepsToAdvance, totalStepsRef.current);

        setCurrentStepIndex(nextStep);
        lastStepTimeRef.current = timestamp;

        if (nextStep >= totalStepsRef.current) {
          setIsPlaying(false);
          return;
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    if (isPlaying) {
      lastStepTimeRef.current = performance.now();
      animationFrameId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying]);

  // Actions
  const play = useCallback(() => {
    if (currentStepRef.current >= totalStepsRef.current) {
      setCurrentStepIndex(0);
    }
    setIsPlaying(true);
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlayingRef.current) {
      pause();
    } else {
      play();
    }
  }, [play, pause]);

  const stepForward = useCallback(() => {
    pause();
    setCurrentStepIndex((prev) => Math.min(prev + 1, totalStepsRef.current));
  }, [pause]);

  const stepBackward = useCallback(() => {
    pause();
    setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
  }, [pause]);

  const seekToStep = useCallback((index: number) => {
    const valid = Math.max(0, Math.min(index, totalStepsRef.current));
    setCurrentStepIndex(valid);
  }, []);

  const resetToInitial = useCallback(() => {
    pause();
    setCurrentStepIndex(0);
  }, [pause]);

  const randomizeArray = useCallback(() => {
    pause();
    const newArr = generateArrayPreset(datasetPreset, arraySize, customInput);
    setInitialArray(newArr);
    setCurrentStepIndex(0);
  }, [datasetPreset, arraySize, customInput, pause]);

  const selectAlgorithm = useCallback((id: AlgorithmId) => {
    pause();
    setSelectedAlgorithm(id);
    setCurrentStepIndex(0);
  }, [pause]);

  const setArraySize = useCallback((size: number) => {
    pause();
    const clampedSize = Math.max(5, Math.min(100, size));
    setArraySizeState(clampedSize);
    const newArr = generateArrayPreset(datasetPreset, clampedSize, customInput);
    setInitialArray(newArr);
    setCurrentStepIndex(0);
  }, [datasetPreset, customInput, pause]);

  const setDatasetPreset = useCallback((preset: DatasetPreset, customData?: string) => {
    pause();
    setDatasetPresetState(preset);
    if (customData !== undefined) {
      setCustomInput(customData);
    }
    const newArr = generateArrayPreset(preset, arraySize, customData || customInput);
    setInitialArray(newArr);
    setCurrentStepIndex(0);
  }, [arraySize, customInput, pause]);

  const applyCustomInput = useCallback((inputStr: string) => {
    pause();
    setCustomInput(inputStr);
    setDatasetPresetState('custom');
    const newArr = generateArrayPreset('custom', arraySize, inputStr);
    setArraySizeState(newArr.length);
    setInitialArray(newArr);
    setCurrentStepIndex(0);
    setCustomInputModalOpen(false);
  }, [arraySize, pause]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const toggleStabilityTags = useCallback(() => {
    setShowStabilityTags((prev) => !prev);
  }, []);

  const toggleReduceMotion = useCallback(() => {
    setReduceMotion((prev) => !prev);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if inside input or textarea
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        stepForward();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        stepBackward();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        randomizeArray();
      } else if (e.code === 'Home') {
        e.preventDefault();
        resetToInitial();
      } else if (e.code === 'End') {
        e.preventDefault();
        seekToStep(totalStepsRef.current);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, stepForward, stepBackward, randomizeArray, resetToInitial, seekToStep]);

  return (
    <VisualizerContext.Provider
      value={{
        selectedAlgorithm,
        arraySize,
        datasetPreset,
        customInput,
        initialArray,
        steps,
        snapshots,
        currentStepIndex: boundedStepIndex,
        currentSnapshot,
        isPlaying,
        speed,
        soundEnabled,
        showStabilityTags,
        reduceMotion,
        colorTheme,
        isCallStackOpen,
        isPseudocodeOpen,
        isLegendOpen,
        isLearnMoreOpen,
        isCustomInputModalOpen,

        selectAlgorithm,
        setArraySize,
        setDatasetPreset,
        setSpeed,
        togglePlay,
        play,
        pause,
        stepForward,
        stepBackward,
        seekToStep,
        resetToInitial,
        randomizeArray,
        applyCustomInput,
        toggleSound,
        toggleStabilityTags,
        toggleReduceMotion,
        setColorTheme,
        setCallStackOpen,
        setPseudocodeOpen,
        setLegendOpen,
        setLearnMoreOpen,
        setCustomInputModalOpen,
      }}
    >
      {children}
    </VisualizerContext.Provider>
  );
}

export function useVisualizer() {
  const context = useContext(VisualizerContext);
  if (!context) {
    throw new Error('useVisualizer must be used within a VisualizerProvider');
  }
  return context;
}
