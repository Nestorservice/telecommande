import { useCallback, useEffect, useRef, useState } from 'react';
import { NativeModules } from 'react-native';
import { IRCode } from '../data/irCodes';
import { Logger } from '../utils/logger';
import { validateFrequency, validatePattern } from '../utils/irConverter';

const { IrModule } = NativeModules;

export type IRStatus = 'idle' | 'sending' | 'sent' | 'error' | 'no_hardware';

interface UseIRResult {
  status: IRStatus;
  hasIR: boolean | null;
  transmit: (code: IRCode) => Promise<void>;
  checkHardware: () => Promise<boolean>;
}

export function useIR(): UseIRResult {
  const [status, setStatus] = useState<IRStatus>('idle');
  const [hasIR, setHasIR] = useState<boolean | null>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const checkHardware = useCallback(async (): Promise<boolean> => {
    try {
      if (!IrModule) {
        Logger.warn('useIR', 'Module IR natif non disponible');
        setHasIR(false);
        return false;
      }
      const available: boolean = await IrModule.hasIrEmitter();
      setHasIR(available);
      if (!available) {
        setStatus('no_hardware');
      }
      return available;
    } catch (err) {
      Logger.error('useIR', 'Erreur lors de la verification IR', err);
      setHasIR(false);
      return false;
    }
  }, []);

  useEffect(() => {
    checkHardware();
    return () => {
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
    };
  }, [checkHardware]);

  const transmit = useCallback(async (code: IRCode): Promise<void> => {
    if (!hasIR) {
      Logger.warn('useIR', 'Tentative de transmission sans emetteur IR');
      setStatus('no_hardware');
      return;
    }

    if (!validateFrequency(code.frequency)) {
      Logger.error('useIR', 'Frequence IR invalide', code.frequency);
      setStatus('error');
      return;
    }

    if (!validatePattern(code.pattern)) {
      Logger.error('useIR', 'Motif IR invalide', code.pattern.length);
      setStatus('error');
      return;
    }

    try {
      setStatus('sending');
      Logger.debug('useIR', `Transmission: ${code.frequency}Hz, ${code.pattern.length} impulsions`);
      await IrModule.transmit(code.frequency, code.pattern);
      setStatus('sent');
      Logger.info('useIR', 'Transmission reussie');
    } catch (err) {
      Logger.error('useIR', 'Echec de la transmission IR', err);
      setStatus('error');
    } finally {
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
      resetTimer.current = setTimeout(() => setStatus('idle'), 1500);
    }
  }, [hasIR]);

  return { status, hasIR, transmit, checkHardware };
}
