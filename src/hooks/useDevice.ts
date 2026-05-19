import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DecoderCodes, IRCode, TVCodes, irCodesDecoder, irCodesTV } from '../data/irCodes';
import { Logger } from '../utils/logger';

export type DeviceType = 'tv' | 'decoder';

const STORAGE_KEY_BRAND = '@universalremote/brand';
const STORAGE_KEY_TYPE = '@universalremote/deviceType';

const DEFAULT_TV_BRAND = 'samsung';
const DEFAULT_DECODER_BRAND = 'canalplus';

interface UseDeviceResult {
  deviceType: DeviceType;
  selectedBrand: string;
  tvCodes: TVCodes | null;
  decoderCodes: DecoderCodes | null;
  setDeviceType: (type: DeviceType) => void;
  setBrand: (brand: string) => void;
  isLoading: boolean;
}

export function useDevice(): UseDeviceResult {
  const [deviceType, setDeviceTypeState] = useState<DeviceType>('tv');
  const [selectedBrand, setSelectedBrandState] = useState<string>(DEFAULT_TV_BRAND);
  const [isLoading, setIsLoading] = useState(true);

  // Charge les preferences sauvegardees au demarrage
  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const [savedType, savedBrand] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY_TYPE),
          AsyncStorage.getItem(STORAGE_KEY_BRAND),
        ]);
        if (savedType === 'tv' || savedType === 'decoder') {
          setDeviceTypeState(savedType);
        }
        if (savedBrand) {
          setSelectedBrandState(savedBrand);
        }
      } catch (err) {
        Logger.error('useDevice', 'Erreur lors du chargement des preferences', err);
      } finally {
        setIsLoading(false);
      }
    };
    loadPreferences();
  }, []);

  const setDeviceType = useCallback((type: DeviceType) => {
    setDeviceTypeState(type);
    const defaultBrand = type === 'tv' ? DEFAULT_TV_BRAND : DEFAULT_DECODER_BRAND;
    setSelectedBrandState(defaultBrand);
    AsyncStorage.setItem(STORAGE_KEY_TYPE, type).catch(err =>
      Logger.error('useDevice', 'Erreur sauvegarde type', err),
    );
    AsyncStorage.setItem(STORAGE_KEY_BRAND, defaultBrand).catch(err =>
      Logger.error('useDevice', 'Erreur sauvegarde marque', err),
    );
  }, []);

  const setBrand = useCallback((brand: string) => {
    setSelectedBrandState(brand);
    AsyncStorage.setItem(STORAGE_KEY_BRAND, brand).catch(err =>
      Logger.error('useDevice', 'Erreur sauvegarde marque', err),
    );
  }, []);

  const tvCodes: TVCodes | null = deviceType === 'tv'
    ? irCodesTV[selectedBrand] ?? null
    : null;

  const decoderCodes: DecoderCodes | null = deviceType === 'decoder'
    ? irCodesDecoder[selectedBrand] ?? null
    : null;

  return {
    deviceType,
    selectedBrand,
    tvCodes,
    decoderCodes,
    setDeviceType,
    setBrand,
    isLoading,
  };
}
