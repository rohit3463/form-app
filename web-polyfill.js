// Polyfill for PlatformConstants on web
if (typeof window !== 'undefined') {
  // Web platform polyfill
  const PlatformConstants = {
    isTesting: false,
    reactNativeVersion: { major: 0, minor: 74, patch: 5 },
    forceTouchAvailable: false,
    interfaceIdiom: 'pad',
    systemName: 'web',
  };

  // Mock TurboModuleRegistry if needed
  if (!global.TurboModuleRegistry) {
    global.TurboModuleRegistry = {
      getEnforcing: (name) => {
        if (name === 'PlatformConstants') {
          return PlatformConstants;
        }
        if (name === 'NativePerformanceCxx' || name === 'NativePerformanceObserverCxx') {
          return null;
        }
        return null;
      },
      get: (name) => {
        if (name === 'PlatformConstants') {
          return PlatformConstants;
        }
        return null;
      },
    };
  }
}
